"use client";

import { useState, type FormEvent } from "react";
import { useBooking } from "@/hooks/useBooking";
import styles from "./BookingForm.module.css";

type Props = { carId: string };
type FieldName = "name" | "email" | "comment";
type FormValues = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = { name: "", email: "", comment: "" };
const namePattern = /^[\p{L}][\p{L}\s'-]+$/u;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();

  if (!name || !namePattern.test(name)) errors.name = "Please enter your name.";
  if (!email || !emailPattern.test(email)) errors.email = "Please enter your email.";
  if (!values.comment.trim()) errors.comment = "Comment is required";
  return errors;
}

function ErrorIcon({ textarea = false }: { textarea?: boolean }) {
  return (
    <svg
      className={textarea ? `${styles.errorIcon} ${styles.errorIconTextarea}` : styles.errorIcon}
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path d="M16 2.667c-7.364 0-13.333 5.969-13.333 13.333S8.636 29.333 16 29.333 29.333 23.364 29.333 16 23.364 2.667 16 2.667Zm0 7.333v6.667m0 4.666v.014" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function BookingForm({ carId }: Props) {
  const booking = useBooking(carId);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: FieldName, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (submitted) setErrors(validate(nextValues));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await booking.mutateAsync({
        name: values.name.trim(),
        email: values.email.trim(),
        comment: values.comment.trim(),
      });
      setValues(initialValues);
      setErrors({});
      setSubmitted(false);
    } catch {
      // The mutation error is rendered below the form.
    }
  }

  const fieldClass = (field: FieldName) =>
    errors[field] ? `${styles.field} ${styles.invalid}` : styles.field;

  return (
    <section className={styles.formCard}>
      <h2 className={styles.title}>Book your car now</h2>
      <p className={styles.description}>Stay connected! We are always ready to help you.</p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.fields}>
          <div className={fieldClass("name")}>
            <input
              className={styles.input}
              type="text"
              name="name"
              id="booking-name"
              placeholder={errors.name ? "" : "Name*"}
              autoComplete="name"
              value={values.name}
              onChange={(event) => handleChange("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "booking-name-error" : undefined}
              aria-label="Name"
              required
            />
            {errors.name && (
              <>
                <label htmlFor="booking-name" className={styles.floatingLabel}>Name*</label>
                <ErrorIcon />
                <p className={styles.errorText} id="booking-name-error">{errors.name}</p>
              </>
            )}
          </div>

          <div className={fieldClass("email")}>
            <input
              className={styles.input}
              type="email"
              name="email"
              id="booking-email"
              placeholder={errors.email ? "" : "Email*"}
              autoComplete="email"
              value={values.email}
              onChange={(event) => handleChange("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "booking-email-error" : undefined}
              aria-label="Email"
              required
            />
            {errors.email && (
              <>
                <label htmlFor="booking-email" className={styles.floatingLabel}>Email*</label>
                <ErrorIcon />
                <p className={styles.errorText} id="booking-email-error">{errors.email}</p>
              </>
            )}
          </div>

          <div className={fieldClass("comment")}>
            <textarea
              className={`${styles.input} ${styles.textarea}`}
              name="comment"
              id="booking-comment"
              placeholder="Comment"
              value={values.comment}
              onChange={(event) => handleChange("comment", event.target.value)}
              aria-invalid={Boolean(errors.comment)}
              aria-describedby={errors.comment ? "booking-comment-error" : undefined}
              maxLength={500}
            />
            {errors.comment && (
              <>
                <ErrorIcon textarea />
                <p className={styles.errorText} id="booking-comment-error">{errors.comment}</p>
              </>
            )}
          </div>
        </div>

        <button
          type="submit"
          className={booking.isPending ? `${styles.button} ${styles.sending}` : styles.button}
          disabled={booking.isPending}
        >
          {booking.isPending ? "Sending..." : "Send"}
        </button>

        {booking.isSuccess && (
          <p className={styles.success} role="status">Your booking request has been sent successfully!</p>
        )}
        {booking.isError && (
          <p className={styles.error} role="alert">Something went wrong. Please try again.</p>
        )}
      </form>
    </section>
  );
}
