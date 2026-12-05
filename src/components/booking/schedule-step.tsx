import DateGrid from "./date-grid"
import TimeGrid from "./time-grid"

type Props = {
  durationMinutes: number
  date: string
  time: string
  onDate: (d: string) => void
  onTime: (t: string) => void
}

const ScheduleStep = ({
  durationMinutes,
  date,
  time,
  onDate,
  onTime,
}: Props) => (
  <div className="space-y-5">
    <section>
      <h3 className="mb-2 text-sm font-medium text-foreground">
        Day <span className="font-normal text-subtle">· Monday to Friday</span>
      </h3>
      <DateGrid
        durationMinutes={durationMinutes}
        value={date}
        onChange={onDate}
      />
    </section>
    <section>
      <h3 className="mb-2 text-sm font-medium text-foreground">Time</h3>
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
