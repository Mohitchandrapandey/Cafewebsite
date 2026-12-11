export const required = (v, msg = 'This field is required') =>
  v === undefined || v === null || String(v).trim() === '' ? msg : ''

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address'

export const isPhone = (v) => /^[+\d][\d\s()-]{6,}$/.test(v) ? '' : 'Please enter a valid phone number'

export const isFutureDate = (v) => {
  if (!v) return 'Please choose a date'
  const d = new Date(v)
  const today = new Date(); today.setHours(0, 0, 0, 0)
  return d >= today ? '' : 'Date cannot be in the past'
}

export function validateReservation(values) {
  const errors = {}
  errors.fullName = required(values.fullName, 'Full name is required')
  errors.email = required(values.email, 'Email is required') || isEmail(values.email)
  errors.phone = required(values.phone, 'Phone number is required') || isPhone(values.phone)
  errors.date = isFutureDate(values.date)
  errors.time = required(values.time, 'Please choose a time')
  errors.guests = required(values.guests, 'Number of guests is required')
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v))
}
