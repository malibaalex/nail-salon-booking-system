import { formatTime, timeSlots } from "@/lib/core/utils/client/book-rule"

type Props = {
  date: string
  durationMinutes: number
  value: string
  onChange: (time: string) => void
}

const TimeGrid = ({ date, durationMinutes, value, onChange }: Props) => {
  if (!date) {
    return <p className="text-sm text-subtle">Choose a day to see times.</p>
  }

  const slots = timeSlots(date, durationMinutes)
  if (slots.length === 0) {
    return <p className="text-sm text-subtle">No times left on this day.</p>
  }

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {slots.map((slot) => {
        const active = slot === value
        return (
          <button
            key={slot}
            type="button"
            onClick={() => onChange(slot)}
            aria-pressed={active}
            className={`h-9 border text-sm font-medium transition-colors ${
              active
                ? "border-primary bg-primary text-white"
                : "border-line bg-surface text-foreground hover:border-accent"
            }`}
          >
            {formatTime(slot)}
          </button>
        )
      })}
    </div>
  )
}

export default TimeGrid
