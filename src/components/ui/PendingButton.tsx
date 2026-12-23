import type { ComponentPropsWithoutRef } from "react";
import Spinner from "@/components/ui/Spinner";

/**
 * A plain button that can be busy: while `loading` it can't be clicked again and shows a spinner
 * with `loadingLabel`. Style it with `className`. `Button` uses this too.
 */
export default function PendingButton({
  loading,
  loadingLabel = "Please wait...",
  disabled,
  children,
  type = "button",
  className = "",
  ...props
}: ComponentPropsWithoutRef<"button"> & { loading: boolean; loadingLabel?: string }) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <Spinner />
          {loadingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}
