import type { DateTime } from 'luxon'

/** Today as `YYYY-MM-DD` in the user's local timezone */
export const getTodayString = () => {
  const today = new Date()
  const month = (today.getMonth() + 1).toString().padStart(2, '0')
  const day = today.getDate().toString().padStart(2, '0')
  return `${today.getFullYear()}-${month}-${day}`
}

export const getTodayDatetime = () => {
  const str = getTodayString()
  return fromStringToDatetime(str)
}

/**
 * Parse a `YYYY-MM-DD` string as midnight in the user's local timezone.
 * Throws if the string is not a valid ISO date.
 */
export const fromStringToDatetime = (dateString: string) => {
  const parts = dateString.split('-')

  if (parts.length !== 3)
    throw new Error(`Not an ISO date string ${dateString}`)
  if (parts[0].length !== 4)
    throw new Error(`Not a valid year ${parts[0]} in ${dateString}`)
  if (parts[1].length !== 2)
    throw new Error(`Not a valid month ${parts[1]} in ${dateString}`)
  if (parts[2].length !== 2)
    throw new Error(`Not a valid day ${parts[2]} in ${dateString}`)

  const date = dc.luxon.DateTime.fromISO(dateString, { zone: 'local' })

  if (!date.isValid) throw new Error(`Invalid date ${dateString}`)

  return date
}

export const fromStringToDate = (dateString: string) => {
  const [year, month, day] = dateString.split('-')
  return new Date(
    parseInt(year, 10),
    parseInt(month, 10) - 1,
    parseInt(day, 10)
  )
}

/** ISO week tag, e.g. `2026-W07` */
export const getWeekTag = (datetime: DateTime): `${number}-W${string}` => {
  return `${datetime.year}-W${datetime.weekNumber.toString().padStart(2, '0')}`
}

/** Whole days between a date and today (positive means in the past) */
export const getOffsetWithToday = (datetime: DateTime) => {
  const today = getTodayDatetime()

  return today.diff(datetime, 'days').days
}

/**
 * Human label for a past date: `Today`, `Yesterday`, `3 DA` (`3 days ago` when long)
 * up to a week, then `MMM dd`.
 */
export const getSemanticDateOffset = (datetime: DateTime, long = false) => {
  const offset = getOffsetWithToday(datetime)
  const isToday = offset === 0
  const isYesterday = offset === 1

  if (isToday) return 'Today'
  if (isYesterday) return 'Yesterday'
  if (offset < 8) return `${offset} ${long ? 'days ago' : 'DA'}`
  return datetime.toFormat('MMM dd')
}
