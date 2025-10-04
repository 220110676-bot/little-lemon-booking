import React, { useEffect, useMemo, useState } from 'react'
import { getAvailableTimes, submitReservation } from './BookingService'

const initial = {
  name: '',
  email: '',
  date: '',
  time: '',
  guests: 2,
  occasion: 'None',
  notes: ''
}

function validate(values){
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required.'
  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email.'

  if (!values.date) errors.date = 'Pick a date.'
  else {
    const today = new Date(); today.setHours(0,0,0,0)
    const d = new Date(values.date); d.setHours(0,0,0,0)
    if (d < today) errors.date = 'Date cannot be in the past.'
  }

  if (!values.time) errors.time = 'Pick a time.'
  if (values.guests < 1 || values.guests > 10) errors.guests = 'Guests must be between 1 and 10.'

  return errors
}

export default function BookingForm(){
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ sending:false, success:null, message:'' })

  const times = useMemo(() => getAvailableTimes(values.date), [values.date])

  useEffect(()=>{
    // if selected time becomes unavailable when date changes, reset it
    if (values.time && !times.includes(values.time)){
      setValues(v => ({...v, time:''}))
    }
  }, [values.time, times])

  function handleChange(e){
    const { name, value } = e.target
    setValues(v => ({...v, [name]: name === 'guests' ? Number(value) : value }))
  }

  async function handleSubmit(e){
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    setStatus({ sending:true, success:null, message:'' })
    // simulate "async"
    const result = submitReservation(values)
    if (result.ok){
      setStatus({ sending:false, success:true, message:`Booking confirmed. Ref ${result.ref}.` })
      setValues(initial)
    } else {
      setStatus({ sending:false, success:false, message:'Please fix the errors below.' })
      setErrors(result.errors)
    }
  }

  const todayISO = new Date().toISOString().split('T')[0]

  return (
    <form className="form" onSubmit={handleSubmit} noValidate aria-describedby="form-help">
      <p id="form-help" className="helper full">All fields marked * are required.</p>

      <div>
        <label htmlFor="name">Full name *</label>
        <input
          id="name" name="name" type="text" autoComplete="name"
          value={values.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby="name-err"
        />
        {errors.name && <div role="alert" id="name-err" className="error">{errors.name}</div>}
      </div>

      <div>
        <label htmlFor="email">Email *</label>
        <input
          id="email" name="email" type="email" autoComplete="email"
          value={values.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby="email-err"
        />
        {errors.email && <div role="alert" id="email-err" className="error">{errors.email}</div>}
      </div>

      <div>
        <label htmlFor="date">Date *</label>
        <input
          id="date" name="date" type="date" min={todayISO}
          value={values.date} onChange={handleChange} aria-invalid={Boolean(errors.date)} aria-describedby="date-err"
        />
        {errors.date && <div role="alert" id="date-err" className="error">{errors.date}</div>}
      </div>

      <div>
        <label htmlFor="time">Time *</label>
        <select
          id="time" name="time" value={values.time} onChange={handleChange}
          aria-invalid={Boolean(errors.time)} aria-describedby="time-err"
        >
          <option value="">Select a time</option>
          {times.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        {errors.time && <div role="alert" id="time-err" className="error">{errors.time}</div>}
        {!errors.time && values.date && times.length === 0 && (
          <div className="helper">No times available for this date. Try another day.</div>
        )}
      </div>

      <div>
        <label htmlFor="guests">Guests (1–10) *</label>
        <input
          id="guests" name="guests" type="number" min="1" max="10"
          value={values.guests} onChange={handleChange} aria-invalid={Boolean(errors.guests)} aria-describedby="guests-err"
        />
        {errors.guests && <div role="alert" id="guests-err" className="error">{errors.guests}</div>}
      </div>

      <div>
        <label htmlFor="occasion">Occasion</label>
        <select id="occasion" name="occasion" value={values.occasion} onChange={handleChange}>
          <option>None</option>
          <option>Birthday</option>
          <option>Anniversary</option>
          <option>Business</option>
        </select>
        <div className="helper">Optional, helps us personalize your experience.</div>
      </div>

      <div className="full">
        <label htmlFor="notes">Notes</label>
        <textarea id="notes" name="notes" rows="3" value={values.notes} onChange={handleChange}
          placeholder="Dietary requirements, seating preferences, etc." />
      </div>

      <div className="full">
        <button className="btn" type="submit" disabled={status.sending}>{
          status.sending ? 'Submitting…' : 'Reserve'
        }</button>
        {status.success && <div className="success" role="status" aria-live="polite">{status.message}</div>}
        {status.success === false && <div className="error" role="alert">{status.message}</div>}
      </div>
    </form>
  )
}
