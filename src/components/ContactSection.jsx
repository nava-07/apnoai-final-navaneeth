import React, { useState } from 'react';
import { Clock, Loader2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, FORMSPREE_CONFIG } from '../data/businessConfig.js';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  message: '',
};

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const endpoint = FORMSPREE_CONFIG.contactEndpoint;
  const isEndpointConfigured = Boolean(
    endpoint && !endpoint.includes('your-contact-form-id')
  );

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_INFO.whatsappPrefill
  )}`;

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

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      onNotify('Please complete all required contact fields.', 'error');
      return;
    }

    if (!isEndpointConfigured) {
      const msg =
        'Contact message validated, but Formspree is not configured yet. Set VITE_FORMSPREE_CONTACT_ENDPOINT in your .env file to enable live submissions.';
      setStatusMessage({ type: 'notice', text: msg });
      onNotify('Formspree contact endpoint is not configured yet.', 'error');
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
          formType: 'General Contact Enquiry',
          ...form,
        }),
      });
      if (!response.ok) throw new Error('Failed');
      setForm(INITIAL_CONTACT);
      setStatusMessage({
        type: 'success',
        text: 'Thank you for your message. Our team will respond soon.',
      });
      onNotify('Message sent to Brew & Bloom.');
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Could not send your message right now. Please try WhatsApp or email.',
      });
      onNotify('Failed to send message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full px-4 py-3 rounded-xl bg-white border text-sm text-espresso-900 placeholder:text-espresso-500/60 focus:outline-none focus:border-olive-600 transition-colors';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 bg-cream-100/70 border-t border-cream-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-olive-600 font-medium mb-2.5">
            Visit &amp; Contact
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-4xl sm:text-5xl font-semibold text-espresso-950 leading-tight"
          >
            Find us for your next cup
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact info + Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-olive-600 mt-1 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-espresso-950 mb-0.5">Address</p>
                  <p className="text-espresso-600 leading-relaxed">{BUSINESS_INFO.address}</p>
                  <a
                    href={BUSINESS_INFO.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1.5 text-xs font-medium text-olive-700 underline underline-offset-2"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-olive-600 mt-1 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-espresso-950 mb-0.5">Opening Hours</p>
                  {BUSINESS_INFO.hours.map((h) => (
                    <p key={h.day} className="text-espresso-600">
                      {h.day}: {h.time}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-olive-600 mt-1 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-espresso-950 mb-0.5">Phone</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-espresso-600 hover:text-espresso-950 transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-olive-600 mt-1 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-espresso-950 mb-0.5">Email</p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-espresso-600 hover:text-espresso-950 break-all transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-olive-600 text-cream-50 text-sm font-medium hover:bg-olive-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>

            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-cream-300 bg-cream-200 shadow-soft">
              <iframe
                title="Brew & Bloom demonstration location map"
                src={BUSINESS_INFO.mapEmbedUrl}
                loading="lazy"
                className="w-full h-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact enquiry form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-cream-50 border border-cream-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-soft"
            >
              <h3 className="font-serif text-3xl font-semibold text-espresso-950 mb-2">
                Send a message
              </h3>
              <p className="text-sm text-espresso-600 mb-6">
                Questions about private orders, allergens, or catering? Write to us below.
              </p>

              <div className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`${inputBase} ${errors.name ? 'border-red-500' : 'border-cream-300'}`}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-cream-300'}`}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium uppercase tracking-wider text-espresso-700 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className={`${inputBase} ${errors.message ? 'border-red-500' : 'border-cream-300'} resize-y`}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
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
                      : 'bg-cream-100 text-espresso-800 border-cream-300'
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
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
