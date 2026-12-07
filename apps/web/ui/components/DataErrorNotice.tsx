import React from "react";

/**
 * Inline error notice for data-backed views.
 *
 * A failed list request used to render the view's empty state ("Task queue
 * clear!", "No notes yet"), which is indistinguishable from a workspace that
 * really is empty - users would re-create records that already exist. This makes
 * the failure explicit and offers a retry.
 */
export default function DataErrorNotice({
  title,
  message,
  onRetry,
}: {
  title: string;
  message?: string | null;
  onRetry?: () => void | Promise<unknown>;
}) {
  return (
    <div
      role="alert"
      className="mb-4 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-xl text-red-700 dark:text-red-300"
    >
      <p className="text-sm font-bold">{title}</p>
      {message ? <p className="text-xs mt-1">{message}</p> : null}
      {onRetry ? (
        <button
          type="button"
          onClick={() => void onRetry()}
          className="mt-3 px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700 cursor-pointer"
        >
          Retry
        </button>
      ) : null}
    </div>
  );
}
