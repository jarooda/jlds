import * as React from "react";
import "./item.css";

export interface ItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Avatar, icon, or thumbnail before the text. */
  media?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Text, a Badge, or a control after the text. */
  trailing?: React.ReactNode;
  align?: "center" | "start";
  /** For a wide control in `trailing`: it moves below the text on phones. */
  stack?: boolean;
  /** Makes the whole row a link. */
  href?: string;
  target?: string;
  rel?: string;
  /** Only applies when the row is a link or a button. */
  disabled?: boolean;
}

export type ItemGroupProps = React.HTMLAttributes<HTMLDivElement>;

function ItemRoot({
  media,
  title,
  description,
  trailing,
  align = "center",
  stack = false,
  href,
  disabled = false,
  onClick,
  className = "",
  children,
  ...rest
}: ItemProps) {
  const Tag = (href ? "a" : onClick ? "button" : "div") as React.ElementType;
  const interactive = Tag !== "div";
  const tagProps =
    Tag === "a" ? { href: disabled ? undefined : href } : Tag === "button" ? { type: "button", disabled } : {};
  const cls = [
    "jl-item",
    interactive ? "jl-item--interactive" : "",
    align === "start" ? "jl-item--start" : "",
    stack ? "jl-item--stack" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      className={cls}
      aria-disabled={(interactive && disabled) || undefined}
      onClick={disabled ? undefined : onClick}
      {...tagProps}
      {...rest}
    >
      {media && <span className="jl-item__media">{media}</span>}
      <span className="jl-item__body">
        {title && <span className="jl-item__title">{title}</span>}
        {description && <span className="jl-item__desc">{description}</span>}
        {children}
      </span>
      {trailing != null && trailing !== false && <span className="jl-item__trailing">{trailing}</span>}
    </Tag>
  );
}

function ItemGroup({ className = "", ...rest }: ItemGroupProps) {
  return <div className={["jl-item-group", className].filter(Boolean).join(" ")} {...rest} />;
}

export const Item = Object.assign(ItemRoot, { Group: ItemGroup });
