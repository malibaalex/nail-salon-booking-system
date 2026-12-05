"use client"

import { type SubmitEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { ApiError } from "@/lib/api"
import { useAuth } from "@/lib/context/api"
import { AuthSchema } from "@/app/api/v1/_validators/validator-auth"
import { EyeIcon, EyeClosedIcon } from "@phosphor-icons/react"

type FieldErrors = {
  email?: string
  password?: string
}

const LoginForm = () => {
  const router = useRouter()
  const { login } = useAuth()

  const [show, setShow] = useState(false)
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [pending, setPending] = useState(false)

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (pending) return

    const parsed = AuthSchema.SignIn.safeParse(
      Object.fromEntries(new FormData(e.currentTarget)),
    )

    if (!parsed.success) {
      const nextErrors: FieldErrors = {}

      for (const issue of parsed.error.issues) {
        const field = issue.path[0]

        if ((field === "email" || field === "password") && !nextErrors[field]) {
          nextErrors[field] = issue.message
        }
      }

      setFieldErrors(nextErrors)
      setError("")
      return
    }

    setError("")
    setFieldErrors({})
    setPending(true)

    try {
      await login(parsed.data)
      router.replace("/dashboard")
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "We couldn't sign you in. Please try again.",
      )
    } finally {
      setPending(false)
    }
  }

  const inputClassName =
    "h-12 w-full rounded-lg border border-line bg-surface px-4 text-sm text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-subtle/70 hover:border-line-strong focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-danger"

  return (
    <div>
      <div className="mb-8">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
          Administrator
        </p>

        <h2 className="font-brand text-[36px] font-medium leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
          Welcome back.
        </h2>
      </div>

      <form
        className="grid gap-5"
        onSubmit={onSubmit}
        noValidate
        aria-busy={pending}
      >
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-danger/20 bg-danger-tint px-4 py-3 text-sm leading-5 text-danger"
          >
            {error}
          </div>
        )}

        <div className="grid gap-2">
          <label
            htmlFor="email"
            className="text-[13px] font-semibold text-foreground"
          >
            Email address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="you@example.com"
            disabled={pending}
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={inputClassName}
          />

          {fieldErrors.email && (
            <p id="email-error" className="text-xs text-danger">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="grid gap-2">
          <label
            htmlFor="password"
            className="text-[13px] font-semibold text-foreground"
          >
            Password
          </label>

          <div className="relative">
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              disabled={pending}
              aria-invalid={!!fieldErrors.password}
              aria-describedby={
                fieldErrors.password ? "password-error" : undefined
              }
              className={`${inputClassName} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShow((prev) => !prev)}
              disabled={pending}
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
              className="absolute inset-y-0 right-2 my-auto grid size-9 place-items-center rounded-md text-subtle transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50"
            >
              {show ? (
                <EyeClosedIcon size={18} strokeWidth={1.8} />
              ) : (
                <EyeIcon size={18} strokeWidth={1.8} />
              )}
            </button>
          </div>

          {fieldErrors.password && (
            <p id="password-error" className="text-xs text-danger">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={pending}
          className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-hover active:translate-y-px focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 disabled:pointer-events-none disabled:opacity-60"
        >
          {pending ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
              Signing in…
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>
    </div>
  )
}

export default LoginForm
