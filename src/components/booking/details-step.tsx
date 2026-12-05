export type Details = { name: string; phone: string; email: string }

type Props = {
  value: Details
  onChange: (v: Details) => void
  onSubmit: () => void
}

const inputClass =
  "mt-1.5 h-12 w-full border border-line bg-surface px-3 text-base text-foreground outline-none focus:border-accent sm:text-sm"

const DetailsStep = ({ value, onChange, onSubmit }: Props) => {
  const bind = (key: keyof Details) => ({
    value: value[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      onChange({ ...value, [key]: e.target.value }),
  })

  return (
    <form
      id="details-form"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
      className="space-y-4"
    >
      <label className="block text-sm font-medium text-foreground">
        Full name
        <input
          {...bind("name")}
          required
          autoComplete="name"
          className={inputClass}
        />
      </label>
      <label className="block text-sm font-medium text-foreground">
        Phone
        <input
          {...bind("phone")}
          type="tel"
          inputMode="tel"
          required
          minLength={7}
          autoComplete="tel"
          className={inputClass}
        />
      </label>
      <label className="block text-sm font-medium text-foreground">
        Email <span className="font-normal text-subtle">(optional)</span>
        <input
          {...bind("email")}
          type="email"
          autoComplete="email"
          className={inputClass}
        />
      </label>
    </form>
  )
}

export default DetailsStep
