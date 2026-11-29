import React, { useState } from 'react';
import { SERVICES, COMPANY_INFO } from '../data/services.js';
import { Button } from './Button.jsx';

export function ContactForm({ defaultService = '' }) {
  const [values, setValues] = useState({
    fullName: '',
    company: '',
    phone: '',
    service: defaultService || SERVICES[0].title,
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const validate = (formValues) => {
    const nextErrors = {};

    if (!formValues.fullName.trim() || formValues.fullName.trim().length < 2) {
      nextErrors.fullName =
        'Enter your name (at least 2 characters) so we know who to address.';
    }

    const cleanedPhone = formValues.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Enter a valid phone or WhatsApp number with country code, for example +971 50 123 4567.';
    }

    if (!formValues.service) {
      nextErrors.service = 'Choose the service closest to what you need.';
    }

    if (!formValues.message.trim() || formValues.message.trim().length < 15) {
      nextErrors.message =
        'Describe your project or question in at least 15 characters so we can prepare a useful reply.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const lines = [
      `Hello Allana Web, my name is ${values.fullName.trim()}.`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
      `Phone: ${values.phone.trim()}`,
      `Service needed: ${values.service}`,
      `Project details: ${values.message.trim()}`,
    ].filter(Boolean);

    const encodedText = encodeURIComponent(lines.join('\n'));
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodedText}`;
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface-1 border border-line rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-primary">
          Send project details via WhatsApp
        </h2>
        <p className="mt-2 text-sm sm:text-base text-ink-secondary max-w-[60ch]">
          Fill in the fields below. Submitting opens WhatsApp with your message
          pre-filled so you can send it straight to our Dubai desk.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-medium text-ink-primary"
          >
            Your name <span className="text-danger">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className="mt-2 block w-full rounded-lg bg-canvas border border-line-strong px-3.5 py-2.5 text-ink-primary placeholder:text-ink-muted focus:border-teal-text"
            placeholder="Tariq Al Hashimi"
          />
          {errors.fullName && (
            <p
              id="error-fullName"
              role="alert"
              className="mt-1.5 text-sm text-danger"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-ink-primary"
          >
            Company name (optional)
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange}
            className="mt-2 block w-full rounded-lg bg-canvas border border-line-strong px-3.5 py-2.5 text-ink-primary placeholder:text-ink-muted focus:border-teal-text"
            placeholder="Al Noor Trading LLC"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-ink-primary"
          >
            Phone or WhatsApp number <span className="text-danger">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            className="mt-2 block w-full rounded-lg bg-canvas border border-line-strong px-3.5 py-2.5 text-ink-primary placeholder:text-ink-muted focus:border-teal-text"
            placeholder="+971 50 123 4567"
          />
          {errors.phone && (
            <p
              id="error-phone"
              role="alert"
              className="mt-1.5 text-sm text-danger"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-ink-primary"
          >
            Service needed <span className="text-danger">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={handleChange}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'error-service' : undefined}
            className="mt-2 block w-full rounded-lg bg-canvas border border-line-strong px-3.5 py-2.5 text-ink-primary focus:border-teal-text"
          >
            {SERVICES.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
          {errors.service && (
            <p
              id="error-service"
              role="alert"
              className="mt-1.5 text-sm text-danger"
            >
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink-primary"
        >
          What do you want to build or improve?{' '}
          <span className="text-danger">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className="mt-2 block w-full rounded-lg bg-canvas border border-line-strong px-3.5 py-2.5 text-ink-primary placeholder:text-ink-muted focus:border-teal-text"
          placeholder="Tell us what your team currently uses, what is slowing you down, and your target timeline."
        />
        {errors.message && (
          <p
            id="error-message"
            role="alert"
            className="mt-1.5 text-sm text-danger"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
        <Button type="submit" variant="accent" size="lg">
          Open WhatsApp with message
        </Button>

        {submittedUrl && (
          <p className="text-sm text-ink-secondary">
            Did not open?{' '}
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-teal-text underline underline-offset-4"
            >
              Click here to open WhatsApp directly
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}