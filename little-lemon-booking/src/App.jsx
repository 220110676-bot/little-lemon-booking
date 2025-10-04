import React from 'react'
import BookingForm from './components/BookingForm.jsx'

export default function App() {
  return (
    <div className="app">
      <header className="site-header" role="banner">
        <img src="/logo.svg" alt="Little Lemon logo" className="logo" />
        <nav aria-label="Primary" className="nav">
          <a href="#" aria-current="page">Book a Table</a>
          <a href="#">Menu</a>
          <a href="#">About</a>
        </nav>
      </header>

      <main id="main" className="site-main" role="main">
        <section aria-labelledby="booking-title" className="hero">
          <h1 id="booking-title">Reserve a table</h1>
          <p>Fast, accessible, and mobile-friendly booking form.</p>
        </section>

        <section aria-labelledby="form-title" className="form-section">
          <h2 id="form-title">Booking form</h2>
          <BookingForm />
        </section>
      </main>

      <footer className="site-footer" role="contentinfo">
        <small>&copy; <span id="year">{new Date().getFullYear()}</span> Little Lemon. All rights reserved.</small>
      </footer>
    </div>
  )
}
