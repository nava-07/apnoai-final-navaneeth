import React, { useState } from 'react';
import { Calendar, Clock, Loader2, Users } from 'lucide-react';
import { BUSINESS_INFO, FORMSPREE_CONFIG } from '../data/businessConfig.js';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  guests: '2',
  requests: '',
};

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:30 PM',
  '02:00 PM',
  '04:30 PM',
  '06:30 PM',
  '08:00 PM',
];

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  if (!/^[+\d][\d\s-]{8,}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.date) errors.date = 'Please select a preferred date.';
  if (!values.time) errors.time = 'Please choose a preferred time.';
  const guestsNum = Number(values.guests);
  if (!guestsNum || guestsNum < 1 || guestsNum > 12) {
    errors.guests = 'Guests must be between 1 and 12.';
  }
  return errors;
}

export default function ReservationSection({ onNotify }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const endpoint = FORMSPREE_CONFIG.reservationEndpoint;
  const isEndpointConfigured = Boolean(
    endpoint && !endpoint.includes('your-reservation-form-id')
  );

  const todayStr = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      onNotify('Please review the highlighted fields before submitting.', 'error');
      return;
    }

    if (!isEndpointConfigured) {
      const msg =
        'Reservation enquiry validated, but Formspree is not configured yet. Please set VITE_FORMSPREE_RESERVATION_ENDPOINT in your .env file to receive enquiries. No booking has been confirmed.';
      setStatusMessage({ type: 'notice', text: msg });
      onNotify('Formspree endpoint not configured — no booking sent.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: 'Table Reservation Enquiry',
          ...form,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      const successMsg =
        'Your reservation enquiry has been sent. Please note that seating is not confirmed until our café team replies to you.';
      setStatusMessage({ type: 'success', text: successMsg });
      setForm(INITIAL_FORM);
      onNotify('Reservation enquiry sent — awaiting café confirmation.');
    } catch {
      const errorMsg =
        'We could not submit your enquiry right now. Please try again or call us directly.';
      setStatusMessage({ type: 'error', text: errorMsg });
      onNotify('Unable to send reservation enquiry. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full px-4 py-3 rounded-xl bg-white border text-sm text-espresso-900 placeholder:text-espresso-500/60 focus:outline-none focus:border-olive-600 transition-colors';

  return (
    <section id="reserve" aria-labelledby="reserve-heading" className="py-20 sm:py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Intro column */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.24em] text-olive-600 font-medium mb-2.5">
              Table Reservations
            </p>
            <h2
              id="reserve-heading"
              className="font-serif text-4xl sm:text-5xl font-semibold text-espresso-950 leading-tight"
            >
              Reserve your table
            </h2>
            <p className="mt-4 text-espresso-600 leading-relaxed text-base">
              Planning a quiet coffee meeting, weekend brunch, or small celebration? Send us an
              enquiry and our team will confirm seating availability by phone or email.
            </p>

            <div className="mt-8 space-y-4 text-sm text-espresso-700 border-t border-cream-200 pt-6">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-olive-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-espresso-900">Opening Hours</p>
                  {BUSINESS_INFO.hours.map((h) => (
                    <p key={h.day} className="text-espresso-600">
                      {h.day}: {h.time}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-olive-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <p className="text-espresso-600">
                  For groups larger than 12 guests, please call us directly at{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-medium text-espresso-900 underline underline-offset-2"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-olive-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <p className="text-espresso-600">
                  Submitting this form sends a reservation <strong>enquiry only</strong>. All
                  bookings require confirmation from the café team.
                </p>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-cream-100/80 border border-cream-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-soft"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="res-name" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="res-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`${inputBase} ${errors.name ? 'border-red-500' : 'border-cream-300'}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'res-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="res-name-error" className="mt-1 text-xs text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-phone" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`${inputBase} ${errors.phone ? 'border-red-500' : 'border-cream-300'}`}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'res-phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p id="res-phone-error" className="mt-1 text-xs text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="res-email" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="res-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-cream-300'}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'res-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="res-email-error" className="mt-1 text-xs text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-date" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Reservation Date *
                  </label>
                  <input
                    id="res-date"
                    name="date"
                    type="date"
                    min={todayStr}
                    value={form.date}
                    onChange={handleChange}
                    className={`${inputBase} ${errors.date ? 'border-red-500' : 'border-cream-300'}`}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'res-date-error' : undefined}
                  />
                  {errors.date && (
                    <p id="res-date-error" className="mt-1 text-xs text-red-700">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-time" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Preferred Time *
                  </label>
                  <select
                    id="res-time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className={`${inputBase} ${errors.time ? 'border-red-500' : 'border-cream-300'}`}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? 'res-time-error' : undefined}
                  >
                    <option value="">Select time slot</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.time && (
                    <p id="res-time-error" className="mt-1 text-xs text-red-700">
                      {errors.time}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="res-guests" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Number of Guests *
                  </label>
                  <input
                    id="res-guests"
                    name="guests"
                    type="number"
                    min="1"
                    max="12"
                    value={form.guests}
                    onChange={handleChange}
                    className={`${inputBase} ${errors.guests ? 'border-red-500' : 'border-cream-300'}`}
                    aria-invalid={Boolean(errors.guests)}
                    aria-describedby={errors.guests ? 'res-guests-error' : undefined}
                  />
                  {errors.guests && (
                    <p id="res-guests-error" className="mt-1 text-xs text-red-700">
                      {errors.guests}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="res-requests" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="res-requests"
                    name="requests"
                    rows="3"
                    value={form.requests}
                    onChange={handleChange}
                    placeholder="Allergies, window seating preference, or occasion details..."
                    className={`${inputBase} border-cream-300 resize-y`}
                  />
                </div>
              </div>

              {statusMessage && (
                <div
                  role="alert"
                  className={`mt-5 p-4 rounded-xl text-sm border ${
                    statusMessage.type === 'success'
                      ? 'bg-olive-50 text-olive-700 border-olive-200'
                      : statusMessage.type === 'error'
                      ? 'bg-red-50 text-red-800 border-red-200'
                      : 'bg-cream-50 text-espresso-800 border-cream-300'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-espresso-900 text-cream-50 text-sm font-medium hover:bg-olive-700 disabled:opacity-60 transition-colors"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Sending Enquiry...' : 'Send Reservation Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
