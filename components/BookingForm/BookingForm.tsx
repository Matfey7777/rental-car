"use client";

import { useState, type FormEvent } from "react";
import { useBooking } from "@/hooks/useBooking";
import styles from "./BookingForm.module.css";

type Props = { carId: string };
type FieldName = "name" | "email" | "comment";
type Errors = Partial<Record<FieldName, string>>;

function validate(name: string, email: string, comment: string): Errors {
  const errors: Errors = {};
  if (!/^[\p{L}][\p{L}\s'-]{1,79}$/u.test(name.trim())) {
    errors.name = "Please enter your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Please enter your email.";
  }
  if (!comment.trim()) {
    errors.comment = "Comment is required";
  }
  return errors;
}

function ErrorIcon() {
  return (
    <svg className={styles.errorIcon} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7v6" />
      <circle cx="12" cy="17" r=".7" className={styles.errorDot} />
    </svg>
  );
}

export default function BookingForm({ carId }: Props) {
  const booking = useBooking(carId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: FieldName, value: string) {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "comment") setComment(value);

    if (submitted) {
      const next = validate(
        field === "name" ? value : name,
        field === "email" ? value : email,
        field === "comment" ? value : comment,
      );
      setErrors(next);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validate(name, email, comment);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await booking.mutateAsync({
        name: name.trim(),
        email: email.trim(),
        comment: comment.trim(),
      });
      setName("");
      setEmail("");
      setComment("");
      setErrors({});
      setSubmitted(false);
    } catch {
      // The mutation error is displayed below the form.
    }
  }

  return (
    <section className={styles.formCard}>
      <h2>Book your car now</h2>
      <p className={styles.description}>Stay connected! We are always ready to help you.</p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label className={styles.fieldLabel} htmlFor="booking-name">Name*</label>
          <div className={styles.inputWrap}>
            <input
              id="booking-name"
              className={errors.name ? styles.invalid : ""}
              autoComplete="name"
              name="name"
              placeholder="Name*"
              value={name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "booking-name-error" : undefined}
            />
            {errors.name && <ErrorIcon />}
          </div>
          {errors.name && <p className={styles.fieldError} id="booking-name-error">{errors.name}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.fieldLabel} htmlFor="booking-email">Email*</label>
          <div className={styles.inputWrap}>
            <input
              id="booking-email"
              className={errors.email ? styles.invalid : ""}
              autoComplete="email"
              name="email"
              type="email"
              placeholder="Email*"
              value={email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "booking-email-error" : undefined}
            />
            {errors.email && <ErrorIcon />}
          </div>
          {errors.email && <p className={styles.fieldError} id="booking-email-error">{errors.email}</p>}
        </div>

        <div className={styles.field}>
          <div className={styles.inputWrap}>
            <textarea
              className={errors.comment ? styles.invalid : ""}
              name="comment"
              placeholder="Comment"
              value={comment}
              onChange={(event) => updateField("comment", event.target.value)}
              rows={4}
              maxLength={500}
              aria-invalid={Boolean(errors.comment)}
              aria-describedby={errors.comment ? "booking-comment-error" : undefined}
            />
            {errors.comment && <ErrorIcon />}
          </div>
          {errors.comment && <p className={styles.fieldError} id="booking-comment-error">{errors.comment}</p>}
        </div>

        <button type="submit" disabled={booking.isPending}>
          {booking.isPending ? "Sending..." : "Send"}
        </button>

        {booking.isSuccess && (
          <p className={styles.success} role="status">
            Your booking request has been sent successfully!
          </p>
        )}
        {booking.isError && (
          <p className={styles.error} role="alert">
            We could not send your request. Please try again.
          </p>
        )}
      </form>
    </section>
  );
}
