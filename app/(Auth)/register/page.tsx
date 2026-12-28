"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, ShoppingCart, Store } from "lucide-react";
import { toast } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { saveFlashToast } from "@/lib/flash-toast";

type AccountPurpose = "user" | "seller";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole: AccountPurpose =
    searchParams.get("role") === "seller" ? "seller" : "user";

  const [role, setRole] = useState<AccountPurpose>(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "");
    const profileImage = String(formData.get("profileImage") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const address = String(formData.get("address") || "").trim();

    if (!name || name.length < 2) {
      setErrorMessage("Please enter a valid full name (at least 2 characters).");
      return;
    }

    if (
      password.length < 6 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password)
    ) {
      setErrorMessage(
        "Password must be at least 6 characters and include at least 1 uppercase and 1 lowercase letter."
      );
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image: profileImage || undefined,
        profileImage,
        phone,
        address,
        role,
      });

      if (error) {
        const message =
          error.message || "Could not create account. Please try again.";
        setErrorMessage(message);
        toast.danger("Could not create account", { description: message });
        return;
      }

      if (role === "seller") {
        // Full load, so the new session is ready on the next page.
        saveFlashToast(
          "Account created",
          "Now send your business details for admin approval."
        );
        window.location.assign("/become-seller");
        return;
      }

      toast.success("Account created", {
        description: `Welcome to Bechedaw.com, ${name}.`,
      });
      router.push("/");
      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setErrorMessage(message);
      toast.danger("Could not create account", { description: message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[520px] rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-10">
      {/* Badge */}
      <span className="inline-flex items-center rounded-full bg-[#E6F5F3] px-3 py-1 text-[11.5px] font-bold tracking-wide text-[#0D7A6F]">
        CREATE ACCOUNT
      </span>

      {/* Heading */}
      <h1 className="mt-4 text-[28px] font-extrabold tracking-tight text-[#0F172A] sm:text-[32px]">
        Join Bechedaw.com
      </h1>

      {errorMessage && (
        <div className="mt-5 rounded-xl border border-[#FECACA] bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]">
          {errorMessage}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Enter your full name"
            className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Must be unique"
            className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="Min 6 chars, 1 uppercase, 1 lowercase"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] pr-11 pl-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#64748B] transition-colors hover:text-[#0F172A]"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+880 17XX-XXXXXX"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="address"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Address
            </label>
            <input
              id="address"
              name="address"
              type="text"
              autoComplete="street-address"
              placeholder="Dhanmondi, Dhaka"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="profileImage"
            className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
          >
            Profile Image URL
          </label>
          <input
            id="profileImage"
            name="profileImage"
            type="url"
            placeholder="https://... (optional)"
            className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Account Purpose Selection (Buy or Sell) */}
        <fieldset className="pt-1">
          <legend className="mb-2 block text-[13.5px] font-semibold text-[#0F172A]">
            Select Account Purpose
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setRole("user")}
              aria-pressed={role === "user"}
              className={
                role === "user"
                  ? "flex cursor-pointer flex-col items-start rounded-xl border-2 border-[#0D7A6F] bg-[#E6F5F3]/50 p-3.5 text-left transition-colors"
                  : "flex cursor-pointer flex-col items-start rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left transition-colors hover:border-[#CBD5E1]"
              }
            >
              <span
                className={
                  role === "user"
                    ? "flex items-center gap-1.5 text-[13.5px] font-bold text-[#0D7A6F]"
                    : "flex items-center gap-1.5 text-[13.5px] font-bold text-[#0F172A]"
                }
              >
                <ShoppingCart className="size-4" aria-hidden="true" />
                I want to Buy
              </span>
              <span className="mt-1 text-[11.5px] text-[#64748B]">
                role: user • Active immediately
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRole("seller")}
              aria-pressed={role === "seller"}
              className={
                role === "seller"
                  ? "flex cursor-pointer flex-col items-start rounded-xl border-2 border-[#0D7A6F] bg-[#E6F5F3]/50 p-3.5 text-left transition-colors"
                  : "flex cursor-pointer flex-col items-start rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left transition-colors hover:border-[#CBD5E1]"
              }
            >
              <span
                className={
                  role === "seller"
                    ? "flex items-center gap-1.5 text-[13.5px] font-bold text-[#0D7A6F]"
                    : "flex items-center gap-1.5 text-[13.5px] font-bold text-[#0F172A]"
                }
              >
                <Store className="size-4" aria-hidden="true" />
                I want to Sell
              </span>
              <span className="mt-1 text-[11.5px] text-[#64748B]">
                role: seller • Pending admin approval
              </span>
            </button>
          </div>
          <input type="hidden" name="role" value={role} />
        </fieldset>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading && <Loader2 className="size-4 animate-spin" />}
          <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
        </button>
      </form>

      {/* Sign In Link */}
      <p className="mt-5 text-center text-[13.5px] text-[#64748B]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#0D7A6F] transition-colors hover:text-[#095C54] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

const RegisterPage = () => {
  return (
    <section className="flex flex-1 items-center justify-center bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16">
      <Suspense
        fallback={
          <div className="h-[520px] w-full max-w-[520px] rounded-2xl border border-[#E2E8F0] bg-white" />
        }
      >
        <RegisterForm />
      </Suspense>
    </section>
  );
};

export default RegisterPage;
