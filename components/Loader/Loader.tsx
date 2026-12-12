import css from './Loader.module.css';

interface LoaderProps {
  /** "overlay" covers the cards list, "page" fills the page while a route is loading */
  variant?: 'overlay' | 'page';
  title?: string;
  description?: string;
}

export default function Loader({
  variant = 'overlay',
  title = 'Loading cars...',
  description,
}: LoaderProps) {
  return (
    <div className={css[variant]} role="status" aria-live="polite">
      <div className={css.modal}>
        <svg className={css.spinner} viewBox="0 0 72 72" aria-hidden>
          <circle className={css.track} cx="36" cy="36" r="33" />
          <circle className={css.arc} cx="36" cy="36" r="33" />
        </svg>
        <div className={css.text}>
          <p className={css.title}>{title}</p>
          <p className={css.description}>
            {description ?? (
              <>
                Please wait while we fetch the best <br />
                cars for you
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
