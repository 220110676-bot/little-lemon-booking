// A tiny availability service to simulate fetching available times
export function getAvailableTimes(dateStr){
  // Simple deterministic times by weekday to keep tests stable
  const d = new Date(dateStr)
  if (Number.isNaN(d.valueOf())) return []
  const weekday = d.getUTCDay() // 0..6
  const base = ["17:00","18:00","19:00","20:00","21:00"]
  // Close early on Monday (1): drop last two
  if (weekday === 1) return base.slice(0,3)
  // Busy Friday (5): only two early slots
  if (weekday === 5) return base.slice(0,2)
  return base
}

export function submitReservation(payload){
  // Simulate async submit & server-side validation
  const errors = {}
  const today = new Date(); today.setHours(0,0,0,0)
  const date = new Date(payload.date); date.setHours(0,0,0,0)

  if (date < today) errors.date = "Date cannot be in the past."
  if (!getAvailableTimes(payload.date).includes(payload.time)) errors.time = "Selected time is no longer available."
  if (payload.guests < 1 || payload.guests > 10) errors.guests = "Guests must be between 1 and 10."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) errors.email = "Please enter a valid email."

  if (Object.keys(errors).length) return { ok:false, errors }
  // pretend success
  return { ok:true, ref: "LL-" + Math.random().toString(36).slice(2,8).toUpperCase() }
}
