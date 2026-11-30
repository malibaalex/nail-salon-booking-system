"use client"

import { type SubmitEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { ApiError } from "@/lib/api"
import { useAuth } from "@/lib/context/api"
import { AuthSchema } from "@/app/api/v1/_validators/validator-auth"
import { Eye, EyeOff } from "@/components/ui/icons"

const LoginForm = () => {
  const router = useRouter()
  const { login } = useAuth()
  const [show, setShow] = useState(false)
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (pending) return

    const parsed = AuthSchema.SignIn.safeParse(
      Object.fromEntries(new FormData(e.currentTarget)),
    )
    if (!parsed.success) {
      setError("Enter a valid email and your password.")
      return
    }

    setError("")
    setPending(true)
    try {
      await login(parsed.data)
      router.replace("/dashboard")
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Something went wrong. Try again.",
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit} noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-md bg-danger-tint px-3.5 py-2.5 text-sm text-danger"
        >
          {error}
        </div>
      )}

      <div className="grid gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="you@company.com"
          disabled={pending}
          aria-invalid={!!error}
          className="h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-foreground placeholder:text-subtle transition-colors focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger"
        />
      </div>

      <div className="grid gap-1.5">
        <label
          htmlFor="password"
          className="text-sm font-medium text-foreground"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            disabled={pending}
            aria-invalid={!!error}
            className="h-10 w-full rounded-md border border-line bg-surface pr-10 pl-3 text-sm text-foreground placeholder:text-subtle transition-colors focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger"
          />
          <button
            type="button"
            onClick={() => setShow((prev) => !prev)}
            disabled={pending}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-1 my-auto grid size-8 place-items-center rounded-md text-subtle transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
          >
            {show ? (
              <EyeOff size={18} strokeWidth={1.8} />
            ) : (
              <Eye size={18} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-1 inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover disabled:pointer-events-none disabled:opacity-50"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  )
}

export default LoginForm
