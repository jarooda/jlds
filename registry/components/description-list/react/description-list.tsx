import * as React from "react";
import "./description-list.css";

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  /** `columns` lines values up beside the labels; `split` pushes them to the end of the row. */
  layout?: "columns" | "split";
}

export interface DescriptionListItemProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  /** The value. Shows a dash when empty. */
  children?: React.ReactNode;
}

function DescriptionListRoot({ layout = "columns", className = "", ...rest }: DescriptionListProps) {
  return (
    <dl
      className={["jl-dl", layout === "split" ? "jl-dl--split" : "", className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}

function DescriptionListItem({ label, className = "", children, ...rest }: DescriptionListItemProps) {
  return (
    <div className={["jl-dl__row", className].filter(Boolean).join(" ")} {...rest}>
      <dt className="jl-dl__label">{label}</dt>
      <dd className="jl-dl__value">{children}</dd>
    </div>
  );
}

export const DescriptionList = Object.assign(DescriptionListRoot, { Item: DescriptionListItem });
