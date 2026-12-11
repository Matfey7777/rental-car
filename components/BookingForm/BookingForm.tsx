"use client";

import { useState, type FormEvent } from "react";
import { useBooking } from "@/hooks/useBooking";
import styles from "./BookingForm.module.css";

type Props = { carId: string };

export default function BookingForm({ carId }: Props) {
  const booking = useBooking(carId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await booking.mutateAsync({
        name: name.trim(),
        email: email.trim(),
        ...(comment.trim() ? { comment: comment.trim() } : {}),
      });
      setName("");
      setEmail("");
      setComment("");
    } catch {
      // The mutation error is displayed below the form.
    }
  }

  return (
    <section className={styles.formCard}>
      <h2>Book your car now</h2>
      <p className={styles.description}>
        Stay connected! We are always ready to help you.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          <span className={styles.visuallyHidden}>Name</span>
          <input
            autoComplete="name"
            name="name"
            placeholder="Name*"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            minLength={2}
            maxLength={80}
          />
        </label>
        <label>
          <span className={styles.visuallyHidden}>Email</span>
          <input
            autoComplete="email"
            name="email"
            type="email"
            placeholder="Email*"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          <span className={styles.visuallyHidden}>Comment</span>
          <textarea
            name="comment"
            placeholder="Comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            rows={4}
            maxLength={500}
            className={styles.textarea}
          />
        </label>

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
