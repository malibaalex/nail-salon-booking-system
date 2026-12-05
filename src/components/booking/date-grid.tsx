import {
  dayIndex,
  formatDay,
  timeSlots,
  upcomingWeekdays,
} from "@/lib/core/utils/client/book-rule"

type Props = {
  durationMinutes: number
  value: string
  onChange: (date: string) => void
}

const HEADERS = ["Mon", "Tue", "Wed", "Thu", "Fri"]

const DateGrid = ({ durationMinutes, value, onChange }: Props) => {
  const days = upcomingWeekdays(10) // two weeks, Mon-Fri only
  const leading = dayIndex(days[0])

  return (
    <div>
      <div className="mb-1.5 grid grid-cols-5 gap-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-subtle">
        {HEADERS.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {Array.from({ length: leading }).map((_, i) => (
          <span key={`b${i}`} />
        ))}
        {days.map((date) => {
          const { day, month } = formatDay(date)
          const full = timeSlots(date, durationMinutes).length === 0
          const active = date === value
          return (
            <button
              key={date}
              type="button"
              disabled={full}
              onClick={() => onChange(date)}
              aria-pressed={active}
              className={`flex h-12 flex-col items-center justify-center border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                active
                  ? "border-primary bg-primary text-white"
                  : "border-line bg-surface text-foreground hover:border-accent"
              }`}
            >
              <span className="text-sm font-semibold leading-none">{day}</span>
              <span className="mt-0.5 text-[10px] uppercase opacity-70">
                {month}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DateGrid
