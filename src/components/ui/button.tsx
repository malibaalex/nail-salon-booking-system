import Link from "next/link"
import type { ComponentPropsWithoutRef, ButtonHTMLAttributes } from "react"

type Variant = "primary" | "secondary" | "ghost" | "outline"
type Size = "sm" | "md" | "lg" | "icon"

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary shadow-sm hover:bg-primary-hover hover:shadow-md active:scale-[0.98]",
  secondary: "bg-muted text-foreground hover:bg-muted/80 active:scale-[0.98]",
  ghost: "bg-transparent text-subtle hover:bg-muted hover:text-foreground",
  outline: "border border-line bg-transparent text-foreground hover:bg-muted",
}

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-9 px-3.5 text-sm",
  lg: "h-11 px-5 text-sm",
  icon: "size-9",
}

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold transition-[color,background-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50"

type SharedProps = {
  variant?: Variant
  size?: Size
  className?: string
}

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: never
  }

type LinkButtonProps = SharedProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className"> & {
    href: string
  }

type Props = ButtonProps | LinkButtonProps

const buttonClass = (variant: Variant, size: Size, className = "") =>
  `${base} ${variants[variant]} ${sizes[size]} ${className}`

const Button = (props: Props) => {
  const { variant = "primary", size = "md", className = "", ...rest } = props

  const classes = buttonClass(variant, size, className)

  if ("href" in props && props.href) {
    return (
      <Link
        {...(rest as Omit<LinkButtonProps, keyof SharedProps>)}
        href={props.href}
        className={classes}
      />
    )
  }

  return <button {...(rest as ButtonProps)} className={classes} />
}

export default Button
