import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import BookingForm from '../components/BookingForm.jsx'

function fillBase(){
  fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Fahad Test' } })
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'fahad@example.com' } })
  const todayISO = new Date().toISOString().split('T')[0]
  fireEvent.change(screen.getByLabelText(/^date/i), { target: { value: todayISO } })
  const time = screen.getByLabelText(/^time/i)
  // pick first real option if available
  if (time.options.length > 1) {
    fireEvent.change(time, { target: { value: time.options[1].value } })
  }
  fireEvent.change(screen.getByLabelText(/guests/i), { target: { value: '2' } })
}

describe('BookingForm', () => {
  beforeEach(() => {
    render(<BookingForm />)
  })

  it('renders all required fields', () => {
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^time/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/guests/i)).toBeInTheDocument()
  })

  it('validates required fields', () => {
    fireEvent.click(screen.getByRole('button', { name: /reserve/i }))
    expect(screen.getAllByRole('alert').length).toBeGreaterThan(0)
  })

  it('submits successfully with valid values', () => {
    fillBase()
    fireEvent.click(screen.getByRole('button', { name: /reserve/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/booking confirmed/i)
  })

  it('rejects invalid guest count', () => {
    fillBase()
    fireEvent.change(screen.getByLabelText(/guests/i), { target: { value: '12' } })
    fireEvent.click(screen.getByRole('button', { name: /reserve/i }))
    expect(screen.getByText(/between 1 and 10/i)).toBeInTheDocument()
  })
})
