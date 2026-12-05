import DateGrid from "./date-grid"
import TimeGrid from "./time-grid"

type Props = {
  durationMinutes: number
  date: string
  time: string
  onDate: (d: string) => void
  onTime: (t: string) => void
}

const label =
  "mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-subtle"

const ScheduleStep = ({
  durationMinutes,
  date,
  time,
  onDate,
  onTime,
}: Props) => (
  <div className="space-y-4">
    <section>
      <h3 className={label}>Day · Monday to Friday</h3>
      <DateGrid
        durationMinutes={durationMinutes}
        value={date}
        onChange={onDate}
      />
    </section>
    <section>
      <h3 className={label}>Time</h3>
      <TimeGrid
        date={date}
        durationMinutes={durationMinutes}
        value={time}
        onChange={onTime}
      />
    </section>
  </div>
)

export default ScheduleStep
