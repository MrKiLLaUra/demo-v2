// Christmas decorations (banner, snow, lights, deals section) switch off automatically
// after the end date below. Set CHRISTMAS_FORCE_OFF to true to remove them sooner.
const CHRISTMAS_FORCE_OFF = false
export const CHRISTMAS_ENDS = new Date("2027-01-11T00:00:00") // end of 10 January 2027

export const CHRISTMAS_ACTIVE = !CHRISTMAS_FORCE_OFF && new Date() < CHRISTMAS_ENDS
