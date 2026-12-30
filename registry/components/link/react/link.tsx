import * as React from "react";
import "./link.css";

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Underline on hover only. For links that stand alone, not inside a sentence. */
  quiet?: boolean;
  /** Opens in a new tab and shows an arrow. */
  external?: boolean;
  /** What screen readers hear for the arrow. */
  externalLabel?: string;
}

export function Link({
  quiet = false,
  external = false,
  externalLabel = "(opens in a new tab)",
  className = "",
  children,
  ...rest
}: LinkProps) {
  return (
    <a
      className={["jl-link", quiet ? "jl-link--quiet" : "", className].filter(Boolean).join(" ")}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      {...rest}
    >
      {children}
      {external && (
        <svg className="jl-link__icon" viewBox="0 0 24 24" fill="none" role="img" aria-label={externalLabel}>
          <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  );
}
