// Set in .env on your computer, and in the project settings on Vercel.
const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

if (!baseUrl) {
  throw new Error("NEXT_PUBLIC_API_URL is missing. Add it to the .env file.");
}

export const getBaseUrl = () => baseUrl;
