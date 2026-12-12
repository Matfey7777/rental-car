'use client';

import { useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { FiAlertCircle } from 'react-icons/fi';
import { createBookingRequest } from '@/lib/api';
import css from './BookingForm.module.css';

interface BookingFormProps {
  carId: string;
}

interface FormValues {
  name: string;
  email: string;
  comment: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = { name: '', email: '', comment: '' };

// false on the server and during hydration, true once React runs in the browser
const subscribe = () => () => {};
const useIsHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

// letters (any alphabet), spaces, apostrophes and hyphens, at least 2 characters
const NAME_PATTERN = /^[\p{L}][\p{L}\s'-]+$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();

  if (!name || !NAME_PATTERN.test(name)) errors.name = 'Please enter your name.';
  if (!email || !EMAIL_PATTERN.test(email)) errors.email = 'Please enter your email.';
  if (!values.comment.trim()) errors.comment = 'Comment is required';

  return errors;
}

export default function BookingForm({ carId }: BookingFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  // show errors only after the user has tried to submit
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  // until the page is interactive the button is disabled, so the browser
  // can't submit the form natively and put the entered data into the URL
  const isHydrated = useIsHydrated();

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    // after the first submit, errors update while typing
    if (isSubmitted) setErrors(validate(nextValues));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);

    const formErrors = validate(values);
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return;

    setIsSending(true);
    try {
      const { message } = await createBookingRequest(carId, {
        name: values.name.trim(),
        email: values.email.trim(),
        comment: values.comment.trim(),
      });
      toast.success(message || 'Your booking request has been sent!');
      setValues(INITIAL_VALUES);
      setErrors({});
      setIsSubmitted(false);
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const fieldClass = (hasError: boolean) => (hasError ? `${css.field} ${css.invalid}` : css.field);

  return (
    <section className={css.card}>
      <h2 className={css.title}>Book your car now</h2>
      <p className={css.subtitle}>Stay connected! We are always ready to help you.</p>

      <form className={css.form} onSubmit={handleSubmit} noValidate>
        <div className={css.fields}>
          <div className={fieldClass(Boolean(errors.name))}>
            <input
              className={css.input}
              type="text"
              name="name"
              id="booking-name"
              placeholder={errors.name ? '' : 'Name*'}
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'booking-name-error' : undefined}
              aria-label="Name"
              required
            />
            {errors.name && (
              <>
                <label htmlFor="booking-name" className={css.floatingLabel}>
                  Name*
                </label>
                <FiAlertCircle className={css.errorIcon} aria-hidden />
                <p className={css.errorText} id="booking-name-error">
                  {errors.name}
                </p>
              </>
            )}
          </div>

          <div className={fieldClass(Boolean(errors.email))}>
            <input
              className={css.input}
              type="email"
              name="email"
              id="booking-email"
              placeholder={errors.email ? '' : 'Email*'}
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'booking-email-error' : undefined}
              aria-label="Email"
              required
            />
            {errors.email && (
              <>
                <label htmlFor="booking-email" className={css.floatingLabel}>
                  Email*
                </label>
                <FiAlertCircle className={css.errorIcon} aria-hidden />
                <p className={css.errorText} id="booking-email-error">
                  {errors.email}
                </p>
              </>
            )}
          </div>

          <div className={fieldClass(Boolean(errors.comment))}>
            <textarea
              className={`${css.input} ${css.textarea}`}
              name="comment"
              id="booking-comment"
              placeholder="Comment"
              aria-label="Comment"
              value={values.comment}
              onChange={handleChange}
              aria-invalid={Boolean(errors.comment)}
              aria-describedby={errors.comment ? 'booking-comment-error' : undefined}
              required
            />
            {errors.comment && (
              <>
                <FiAlertCircle
                  className={`${css.errorIcon} ${css.errorIconTextarea}`}
                  aria-hidden
                />
                <p className={css.errorText} id="booking-comment-error">
                  {errors.comment}
                </p>
              </>
            )}
          </div>
        </div>

        <button
          type="submit"
          className={isSending ? `${css.button} ${css.sending}` : css.button}
          disabled={!isHydrated || isSending}
        >
          {isSending ? 'Sending...' : 'Send'}
        </button>
      </form>
    </section>
  );
}
