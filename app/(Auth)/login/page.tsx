"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { toast } from "@heroui/react"
import { authClient } from "@/lib/auth-client"

const LoginPage = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage("")

    const formData = new FormData(e.currentTarget)
    const email = String(formData.get("email") || "")
      .trim()
      .toLowerCase()
    const password = String(formData.get("password") || "")

    setIsLoading(true)
    try {
      const { data, error } = await authClient.signIn.email({
        email,
        password,
      })

      if (error) {
        const message =
          error.message || "Invalid email or password. Please try again."
        setErrorMessage(message)
        toast.danger("Could not log in", { description: message })
        return
      }

      toast.success(`Welcome back, ${data.user.name}`, {
        description: "You are now logged in.",
      })
      // Back to the page that asked for the login. Other websites are ignored.
      const target = new URLSearchParams(window.location.search).get(
        "callbackUrl"
      )
      router.push(target && /^\/(?![/\\])/.test(target) ? target : "/")
      router.refresh()
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong."
      setErrorMessage(message)
      toast.danger("Could not log in", { description: message })
    } finally {
      setIsLoading(false)
    }
  }

  const signIn = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    })
  }

  return (
    <section className="flex flex-1 items-center justify-center bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16">
      <div className="w-full max-w-[460px] rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-10">
        {/* Badge */}
        <span className="inline-flex items-center rounded-full bg-[#E6F5F3] px-3 py-1 text-[12px] font-semibold text-[#0D7A6F]">
          Bechedaw.com • BetterAuth
        </span>

        {/* Heading */}
        <h1 className="mt-4 text-[28px] font-extrabold tracking-tight text-[#0F172A] sm:text-[32px]">
          Welcome Back
        </h1>
        <p className="mt-2 text-[14.5px] text-[#64748B]">
          Sign in to browse, buy, or manage your verified listings.
        </p>

        {errorMessage && (
          <div className="mt-5 rounded-xl border border-[#FECACA] bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]">
            {errorMessage}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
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
              placeholder="raunak@bechedaw.com"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] transition-colors placeholder:text-[#94A3B8] focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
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
                autoComplete="current-password"
                placeholder="••••••••"
                className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] pr-11 pl-3.5 text-[14px] text-[#0F172A] transition-colors placeholder:text-[#94A3B8] focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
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

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading && <Loader2 className="size-4 animate-spin" />}
            <span>{isLoading ? "Signing In..." : "Sign In"}</span>
          </button>
        </form>

        {/* Google Sign In (UI Only) */}
        <button
          type="button"
          className="mt-3.5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-[10px] border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
          onClick={signIn}
        >
          <Image
            src="/images/google-logo.svg"
            alt="Google logo"
            width={18}
            height={18}
          />
          <span>Continue with Google</span>
        </button>

        {/* Register Link */}
        <p className="mt-6 text-[13.5px] text-[#64748B]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#0D7A6F] transition-colors hover:text-[#095C54] hover:underline"
          >
            Register now
          </Link>
        </p>
      </div>
    </section>
  )
}

export default LoginPage
