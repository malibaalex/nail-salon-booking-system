import {
  formatDay,
  timeSlots,
  upcomingWeekdays,
} from "@/lib/core/utils/client/book-rule"

type Props = {
  durationMinutes: number
  value: string
  onChange: (date: string) => void
}

const DateGrid = ({ durationMinutes, value, onChange }: Props) => {
  const days = upcomingWeekdays(10) // two weeks, Mon-Fri only

  return (
    <div className="grid grid-cols-5 gap-1.5">
      {days.map((date) => {
        const { weekday, day, month } = formatDay(date)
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
            <span className="text-[10px] uppercase leading-none opacity-70">
              {weekday}
            </span>
            <span className="mt-1 text-sm font-semibold leading-none">
              {day} {month}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default DateGrid
