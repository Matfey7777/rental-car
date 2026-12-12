import styles from "./Loader.module.css";

type LoaderProps = {
  variant?: "overlay" | "page";
  title?: string;
  description?: string;
};

export default function Loader({
  variant = "overlay",
  title = "Loading cars...",
  description = "Please wait while we fetch the best cars for you",
}: LoaderProps) {
  return (
    <div className={styles[variant]} role="status" aria-live="polite">
      <div className={styles.modal}>
        <svg className={styles.spinner} viewBox="0 0 72 72" aria-hidden="true">
          <circle className={styles.track} cx="36" cy="36" r="33" />
          <circle className={styles.arc} cx="36" cy="36" r="33" />
        </svg>
        <div className={styles.text}>
          <p className={styles.title}>{title}</p>
          <p className={styles.description}>{description}</p>
        </div>
      </div>
    </div>
  );
}
