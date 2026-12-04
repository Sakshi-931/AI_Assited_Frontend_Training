"use client";

import styles from "./error.module.scss";

export default function AppError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const message =
    error instanceof Error
      ? error.message
      : "An unexpected error occurred while loading data.";

  return (
    <section className={styles.errorCard} role="alert">
      <h1 className={styles.title}>Unable to load workspace data</h1>
      <p className={styles.message}>{message}</p>
      <button type="button" onClick={retry} className={styles.retryButton}>
        Try Again
      </button>
    </section>
  );
}
