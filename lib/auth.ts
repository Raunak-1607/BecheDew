import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
};

const MONGODB_URI =
  process.env.MONGODB_URI?.trim() || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME?.trim() || "bechedew";

const client =
  globalForMongo._mongoClient ??
  new MongoClient(MONGODB_URI, {
    maxPoolSize: 10,
    maxIdleTimeMS: 30_000,
    serverSelectionTimeoutMS: 15_000,
    connectTimeoutMS: 10_000,
    socketTimeoutMS: 20_000,
    retryWrites: true,
  });

globalForMongo._mongoClient = client;

export const ensureMongoConnected = () => {
  if (!process.env.MONGODB_URI?.trim()) {
    throw new Error("MONGODB_URI environment variable is not set.");
  }
  return client.connect();
};

export const db = client.db(DB_NAME);

const baseAdapter = mongodbAdapter(db, { client });
const resilientAdapter: typeof baseAdapter = (options) => {
  const adapter = baseAdapter(options);
  return new Proxy(adapter, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver);
      if (typeof value !== "function") return value;
      return async (...args: unknown[]) => {
        await ensureMongoConnected();
        return value.apply(target, args);
      };
    },
  });
};

const APP_URL =
  process.env.BETTER_AUTH_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null) ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
  "http://localhost:3000";

export const auth = betterAuth({
  baseURL: APP_URL,
  trustedOrigins: [
    "http://localhost:3000",
    "https://*.vercel.app",
    APP_URL,
    ...(process.env.NEXT_PUBLIC_APP_URL
      ? [process.env.NEXT_PUBLIC_APP_URL]
      : []),
  ],
  secret: process.env.BETTER_AUTH_SECRET as string,
  emailAndPassword: {
    enabled: true,
    // Same minimum as the register form. BetterAuth uses 8 by default.
    minPasswordLength: 6,
  },
   socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },
  user: {
    modelName: "users",
    additionalFields: {
      profileImage: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      phone: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      address: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      role: {
        type: ["user", "seller", "admin"],
        required: false,
        defaultValue: "user",
        input: true,
      },
      sellerStatus: {
        type: ["pending", "approved", "rejected"],
        required: false,
        input: false,
      },
      businessName: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      businessDescription: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      isBanned: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      wishlist: {
        type: "string[]",
        required: false,
        defaultValue: [],
        input: false,
        // Read from the API, so a long list does not fill the session cookie.
        returned: false,
      },
    },
  },
  databaseHooks: {
    session: {
      create: {
        // Banned accounts cannot sign in.
        before: async (session) => {
          await ensureMongoConnected();
          const user = await db
            .collection("users")
            .findOne({ _id: new ObjectId(session.userId) });
          if (user?.isBanned) {
            throw new APIError("FORBIDDEN", {
              message: "This account is banned.",
            });
          }
        },
      },
    },
    user: {
      update: {
        // Role is chosen at sign-up only, so nobody can make themselves admin.
        before: async (user) => {
          if (user.role !== undefined) {
            throw new APIError("FORBIDDEN", {
              message: "Role cannot be changed.",
            });
          }
        },
      },
      create: {
        before: async (user) => {
          const safeRole = user.role === "seller" ? "seller" : "user";
          const now = new Date();
          return {
            data: {
              ...user,
              email: user.email.toLowerCase().trim(),
              profileImage:
                (typeof user.profileImage === "string" && user.profileImage) ||
                user.image ||
                "",
              phone: typeof user.phone === "string" ? user.phone.trim() : "",
              address:
                typeof user.address === "string" ? user.address.trim() : "",
              role: safeRole,
              sellerStatus: safeRole === "seller" ? "pending" : null,
              businessName:
                typeof user.businessName === "string"
                  ? user.businessName.trim()
                  : "",
              businessDescription:
                typeof user.businessDescription === "string"
                  ? user.businessDescription.trim()
                  : "",
              isBanned: false,
              wishlist: [],
              createdAt: user.createdAt ?? now,
              updatedAt: now,
            },
          };
        },
      },
    },
  },
  database: resilientAdapter,
  plugins: [jwt(), nextCookies()],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 7 * 24 * 60 * 60,
    },
  },
});
