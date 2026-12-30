import * as React from "react";
import "./otp-input.css";

export interface OtpInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size"> {
  /** Number of digits. Ignored when `mask` is set. */
  length?: number;
  /** What each cell accepts: `#` digit, `@` letter, `*` either. Anything else separates cells. */
  mask?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called when the last cell is filled in, by typing, paste, or autofill. */
  onComplete?: (value: string) => void;
  /** Show dots instead of characters, for a PIN. */
  conceal?: boolean;
  invalid?: boolean;
}

/** Mask symbols, the same as in Maska. Any other character is a separator between cells. */
const SYMBOLS: Record<string, string> = { "#": "[0-9]", "@": "[a-zA-Z]", "*": "[a-zA-Z0-9]" };

function parseMask(mask: string) {
  const cells: { accepts: string; after: string }[] = [];
  for (const c of mask) {
    if (SYMBOLS[c]) cells.push({ accepts: SYMBOLS[c], after: "" });
    else if (cells.length) cells[cells.length - 1].after += c;
  }
  return cells;
}

/** Keeps the characters that fit, in order, and drops the rest. */
function fit(text: string, cells: { accepts: string }[]) {
  let out = "";
  for (const c of text) {
    const cell = cells[out.length];
    if (cell && new RegExp(cell.accepts).test(c)) out += c;
  }
  return out;
}

export function OtpInput({
  length = 6,
  mask = "#".repeat(length),
  value,
  defaultValue = "",
  onChange,
  onComplete,
  conceal = false,
  invalid = false,
  onPaste,
  className = "",
  style,
  ...rest
}: OtpInputProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  const cells = parseMask(mask);
  const digitsOnly = !/[@*]/.test(mask);

  function commit(next: string) {
    if (next === current) return;
    setInner(next);
    onChange?.(next);
    if (next.length === cells.length) onComplete?.(next);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const el = e.target;
    const next = fit(el.value, cells);
    if (el.value !== next) {
      const caret = fit(el.value.slice(0, el.selectionStart ?? undefined), cells).length;
      el.value = next;
      el.setSelectionRange(caret, caret);
    }
    commit(next);
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    onPaste?.(e);
    const code = fit(e.clipboardData.getData("text"), cells);
    if (e.defaultPrevented || e.currentTarget.readOnly || code.length < cells.length) return;
    // A whole code replaces what is there, wherever the caret is.
    e.preventDefault();
    commit(code);
  }

  return (
    <div
      className={["jl-otp", className].filter(Boolean).join(" ")}
      style={{ "--length": cells.length, ...style } as React.CSSProperties}
      data-invalid={invalid || undefined}
    >
      <div className="jl-otp__cells" aria-hidden="true">
        {cells.map((cell, i) => (
          <span key={i} className="jl-otp__cell" data-after={cell.after || undefined} />
        ))}
      </div>
      <input
        className="jl-otp__input"
        type={conceal ? "password" : "text"}
        inputMode={digitsOnly ? "numeric" : "text"}
        autoCapitalize={digitsOnly ? undefined : "characters"}
        spellCheck={false}
        autoComplete="one-time-code"
        pattern={cells.map((c) => c.accepts).join("")}
        aria-invalid={invalid || undefined}
        {...rest}
        value={current}
        onChange={handleChange}
        onPaste={handlePaste}
      />
    </div>
  );
}
