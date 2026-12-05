export const STUDIO_TZ = "Africa/Kampala"
export const STUDIO_OFFSET_HOURS = 3 // Uganda has no DST
export const OPEN_HOUR = 9
export const CLOSE_HOUR = 18
export const SLOT_MINUTES = 60

const pad = (n: number) => String(n).padStart(2, "0")
const parse = (date: string) => {
  const [y, m, d] = date.split("-").map(Number)
  return { y, m, d }
}
const toDateString = (dt: Date) =>
  `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`

/** 0 = Monday ... 6 = Sunday */
export const dayIndex = (date: string) => {
  const { y, m, d } = parse(date)
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7
}

export const isWeekday = (date: string) => dayIndex(date) <= 4

export const studioNow = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: STUDIO_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)!.value
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  }
}

const addDays = (date: string, n: number) => {
  const { y, m, d } = parse(date)
  return toDateString(new Date(Date.UTC(y, m - 1, d + n)))
}

export const upcomingWeekdays = (count = 10) => {
  const out: string[] = []
  let cursor = studioNow().date
  while (out.length < count) {
    if (isWeekday(cursor)) out.push(cursor)
    cursor = addDays(cursor, 1)
  }
  return out
}

/** Start times ("HH:mm") that still fit before closing. Empty for weekends/past days. */
export const timeSlots = (date: string, durationMinutes: number) => {
  const now = studioNow()
  if (!isWeekday(date) || date < now.date) return []
  const slots: string[] = []
  for (
    let m = OPEN_HOUR * 60;
    m + durationMinutes <= CLOSE_HOUR * 60;
    m += SLOT_MINUTES
  ) {
    if (date === now.date && m <= now.minutes) continue
    slots.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`)
  }
  return slots
}

export const toStartsAt = (date: string, time: string) =>
  `${date}T${time}:00+${pad(STUDIO_OFFSET_HOURS)}:00`

/** Use on the SERVER to reject weekends / closed hours / past times. */
export const isValidStart = (iso: string, durationMinutes: number) => {
  const t = new Date(iso)
  if (Number.isNaN(t.getTime())) return false
  const local = new Date(t.getTime() + STUDIO_OFFSET_HOURS * 3600_000)
  const time = `${pad(local.getUTCHours())}:${pad(local.getUTCMinutes())}`
  return timeSlots(toDateString(local), durationMinutes).includes(time)
}

export const formatDay = (date: string) => {
  const { y, m, d } = parse(date)
  const dt = new Date(Date.UTC(y, m - 1, d))
  const fmt = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(dt)
  return {
    weekday: fmt({ weekday: "short" }),
    day: d,
    month: fmt({ month: "short" }),
  }
}

export const formatTime = (time: string) => {
  const [h, m] = time.split(":").map(Number)
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`
}

export const formatStartsAt = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: STUDIO_TZ,
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso))
