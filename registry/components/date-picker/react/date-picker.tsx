import * as React from "react";
import { useAnchoredPopup, AnchoredPortal } from "../anchored-popup";
import "./date-picker.css";

export type DatePickerSize = "sm" | "md";

type DateInput = Date | string | number | null | undefined;

export interface DateRange {
  start: Date;
  end: Date;
}
/** What `value` takes, and what `onChange` gives, with and without `range`. */
type PickerInput<R extends boolean> = R extends true ? { start: DateInput; end: DateInput } | null | undefined : DateInput;
type PickerValue<R extends boolean> = R extends true ? DateRange : Date;

const ChevL = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const ChevR = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const CalIcon = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.2" stroke="currentColor" strokeWidth="1.75" /><path d="M3 9.5h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date | null, b: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);
/* `new Date("2024-01-15")` is midnight UTC, the 14th in the Americas; with a time it is local. */
const toDate = (v: DateInput): Date | null =>
  v == null ? null : v instanceof Date ? v : new Date(typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v) ? `${v}T00:00` : v);
/* A single date is a span with only a start. */
const toSpan = (v: unknown): { start: Date | null; end: Date | null } =>
  v && typeof v === "object" && "start" in v && "end" in v
    ? { start: toDate(v.start as DateInput), end: toDate(v.end as DateInput) }
    : { start: toDate(v as DateInput), end: null };

function defaultFormat(d: Date) {
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function buildWeeks(viewMonth: Date, weekStartsOn: number) {
  const first = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
  const lead = (first.getDay() - weekStartsOn + 7) % 7;
  const start = new Date(first);
  start.setDate(1 - lead);
  const weeks: Date[][] = [];
  const cur = new Date(start);
  for (let w = 0; w < 6; w++) {
    const row: Date[] = [];
    for (let i = 0; i < 7; i++) {
      row.push(new Date(cur));
      cur.setDate(cur.getDate() + 1);
    }
    weeks.push(row);
  }
  return weeks;
}

export interface CalendarProps<R extends boolean = false> extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Pick a start and an end day. `value` and `onChange` then use `{ start, end }`. */
  range?: R;
  value?: PickerInput<R>;
  defaultValue?: PickerInput<R>;
  onChange?: (value: PickerValue<R>) => void;
  month?: DateInput;
  defaultMonth?: DateInput;
  onMonthChange?: (month: Date) => void;
  min?: DateInput;
  max?: DateInput;
  disabledDate?: (date: Date) => boolean;
  weekStartsOn?: number;
  size?: DatePickerSize;
}

/**
 * Calendar — a static month grid for picking a date, or a range of dates. The visual core of DatePicker,
 * usable standalone for inline date selection.
 */
export function Calendar<R extends boolean = false>({
  range,
  value,
  defaultValue,
  onChange,
  month: monthProp,
  defaultMonth,
  onMonthChange,
  min,
  max,
  disabledDate,
  weekStartsOn = 0,
  size = "md",
  className = "",
  ...rest
}: CalendarProps<R>) {
  const [innerSel, setInnerSel] = React.useState<unknown>(defaultValue);
  // The first day of a range, until the second is picked.
  const [draft, setDraft] = React.useState<Date | null>(null);
  const sel = draft ? { start: draft, end: null } : toSpan(value !== undefined ? value : innerSel);
  const start = sel.start && startOfDay(sel.start);
  const end = sel.end && startOfDay(sel.end);

  const initialView = toDate(monthProp) || toDate(defaultMonth) || start || new Date();
  const [innerView, setInnerView] = React.useState(new Date(initialView.getFullYear(), initialView.getMonth(), 1));
  const view =
    monthProp !== undefined
      ? new Date(toDate(monthProp)!.getFullYear(), toDate(monthProp)!.getMonth(), 1)
      : innerView;

  const setView = (next: Date) => {
    if (monthProp === undefined) setInnerView(next);
    if (onMonthChange) onMonthChange(next);
  };

  const minD = min ? startOfDay(toDate(min)!) : null;
  const maxD = max ? startOfDay(toDate(max)!) : null;
  const today = startOfDay(new Date());

  const isDisabled = (d: Date) => {
    const day = startOfDay(d);
    if (minD && day < minD) return true;
    if (maxD && day > maxD) return true;
    if (disabledDate && disabledDate(day)) return true;
    return false;
  };

  const pick = (d: Date) => {
    if (isDisabled(d)) return;
    if (range && !draft) return setDraft(d);
    const next = draft ? (d < draft ? { start: d, end: draft } : { start: draft, end: d }) : d;
    setDraft(null);
    if (value === undefined) setInnerSel(next);
    if (onChange) onChange(next as PickerValue<R>);
  };

  const weeks = buildWeeks(view, weekStartsOn);
  const orderedDays = WEEKDAYS.slice(weekStartsOn).concat(WEEKDAYS.slice(0, weekStartsOn));

  return (
    <div className={["jl-cal", size === "sm" ? "jl-cal--sm" : "", className].filter(Boolean).join(" ")} data-range={range || undefined} {...rest}>
      <div className="jl-cal__header">
        <button type="button" className="jl-cal__nav" onClick={() => setView(addMonths(view, -1))} aria-label="Previous month">{ChevL}</button>
        <div className="jl-cal__title" aria-live="polite">{MONTHS[view.getMonth()]} {view.getFullYear()}</div>
        <button type="button" className="jl-cal__nav" onClick={() => setView(addMonths(view, 1))} aria-label="Next month">{ChevR}</button>
      </div>
      <div className="jl-cal__grid" role="grid">
        {orderedDays.map((w) => <div className="jl-cal__weekday" key={w} role="columnheader">{w}</div>)}
        {weeks.flat().map((d, i) => {
          const outside = d.getMonth() !== view.getMonth();
          const isSel = sameDay(d, start) || sameDay(d, end);
          const inRange = !!start && !!end && d > start && d < end;
          const spans = !!start && !!end && start < end;
          const isToday = sameDay(d, today);
          const disabled = isDisabled(d);
          return (
            <button
              type="button"
              key={i}
              className="jl-cal__day"
              role="gridcell"
              disabled={disabled}
              data-outside={outside || undefined}
              data-today={isToday || undefined}
              data-selected={isSel || undefined}
              data-in-range={inRange || undefined}
              data-range-start={(spans && sameDay(d, start)) || undefined}
              data-range-end={(spans && sameDay(d, end)) || undefined}
              aria-selected={isSel || inRange || undefined}
              aria-label={d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              onClick={() => pick(d)}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const ROW = 44; // height of .jl-wheels__opt

interface WheelProps {
  label: string;
  items: { text: string | number; disabled?: boolean }[];
  index: number;
  onIndex: (index: number) => void;
}

/** One column that scrolls and snaps; the row in the middle is the value. */
function Wheel({ label, items, index, onIndex }: WheelProps) {
  const id = React.useId();
  const ref = React.useRef<HTMLDivElement>(null);
  // The row the scroll position stands for, so only outside changes move the wheel, never a flick.
  const seen = React.useRef(-1);
  React.useLayoutEffect(() => {
    if (index === seen.current) return;
    seen.current = index;
    ref.current!.scrollTop = index * ROW;
  }, [index]);

  const keys: Record<string, number> = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: items.length - 1 };
  return (
    <div
      ref={ref}
      className="jl-wheels__col"
      role="listbox"
      tabIndex={0}
      aria-label={label}
      aria-activedescendant={`${id}-${index}`}
      onScroll={(e) => {
        const i = Math.max(0, Math.min(items.length - 1, Math.round(e.currentTarget.scrollTop / ROW)));
        if (i === seen.current) return;
        seen.current = i;
        onIndex(i);
      }}
      onKeyDown={(e) => {
        if (!(e.key in keys)) return;
        e.preventDefault();
        if (items[keys[e.key]]) onIndex(keys[e.key]);
      }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          id={`${id}-${i}`}
          className="jl-wheels__opt"
          role="option"
          aria-selected={i === index}
          aria-disabled={item.disabled || undefined}
          onClick={() => ref.current!.scrollTo({ top: i * ROW, behavior: "smooth" })}
        >
          <span>{item.text}</span>
        </div>
      ))}
    </div>
  );
}

interface DateWheelsProps {
  range?: boolean;
  start: Date | null;
  end: Date | null;
  min: Date | null;
  max: Date | null;
  disabledDate?: (date: Date) => boolean;
  format: (date: Date) => string;
  onDone: (value: Date | DateRange) => void;
}

/** What DatePicker shows on phones in place of the Calendar. */
function DateWheels({ range, start, end, min, max, disabledDate, format, onDone }: DateWheelsProps) {
  const [picks, setPicks] = React.useState(() => {
    let first = start || new Date();
    if (!start && min && first < min) first = min;
    if (!start && max && first > max) first = max;
    return [first, end || first].map((d) => ({ y: d.getFullYear(), m: d.getMonth(), d: d.getDate() }));
  });
  const [active, setActive] = React.useState(0);
  const pick = picks[active];
  const set = (part: Partial<typeof pick>) => setPicks((all) => all.map((p, i) => (i === active ? { ...p, ...part } : p)));

  const daysIn = (p: typeof pick) => new Date(p.y, p.m + 1, 0).getDate();
  // `d` keeps the 31 while the month wheel rolls past shorter months.
  const dates = picks.map((p) => new Date(p.y, p.m, Math.min(p.d, daysIn(p))));
  const isDisabled = (d: Date) =>
    (!!min && d < startOfDay(min)) || (!!max && d > startOfDay(max)) || !!(disabledDate && disabledDate(d));

  const thisYear = new Date().getFullYear();
  const [firstYear] = React.useState(() => Math.min(min ? min.getFullYear() : thisYear - 100, ...picks.map((p) => p.y)));
  const [lastYear] = React.useState(() => Math.max(max ? max.getFullYear() : thisYear + 50, ...picks.map((p) => p.y)));

  return (
    <div className="jl-wheels">
      {range ? (
        <div className="jl-wheels__ends" role="group" aria-label="Date to change">
          {["Start", "End"].map((name, i) => (
            <button type="button" key={name} className="jl-wheels__end" aria-pressed={active === i} onClick={() => setActive(i)}>
              <span>{name}</span> {format(dates[i])}
            </button>
          ))}
        </div>
      ) : (
        <div className="jl-wheels__title">{format(dates[0])}</div>
      )}
      <div className="jl-wheels__cols">
        <Wheel
          label="Day"
          items={Array.from({ length: daysIn(pick) }, (_, i) => ({ text: i + 1, disabled: isDisabled(new Date(pick.y, pick.m, i + 1)) }))}
          index={dates[active].getDate() - 1}
          onIndex={(i) => set({ d: i + 1 })}
        />
        <Wheel label="Month" items={MONTHS.map((text) => ({ text }))} index={pick.m} onIndex={(m) => set({ m })} />
        <Wheel
          label="Year"
          items={Array.from({ length: lastYear - firstYear + 1 }, (_, i) => ({ text: firstYear + i }))}
          index={pick.y - firstYear}
          onIndex={(i) => set({ y: firstYear + i })}
        />
      </div>
      <button
        type="button"
        className="jl-wheels__done"
        disabled={dates.slice(0, range ? 2 : 1).some(isDisabled)}
        onClick={() => {
          const [a, b] = dates;
          onDone(range ? (a <= b ? { start: a, end: b } : { start: b, end: a }) : a);
        }}
      >
        Done
      </button>
    </div>
  );
}

export interface DatePickerProps<R extends boolean = false> extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onChange" | "defaultValue"> {
  /** Pick a start and an end day. `value` and `onChange` then use `{ start, end }`. */
  range?: R;
  value?: PickerInput<R>;
  defaultValue?: PickerInput<R>;
  onChange?: (value: PickerValue<R>) => void;
  placeholder?: string;
  /** Formats one date; a range uses it for both ends. */
  format?: (date: Date) => string;
  min?: DateInput;
  max?: DateInput;
  disabledDate?: (date: Date) => boolean;
  weekStartsOn?: number;
  disabled?: boolean;
  size?: DatePickerSize;
  align?: "start" | "end";
}

/**
 * DatePicker — a trigger button that opens a Calendar in a popover (wheels on phones) and shows the chosen date or range.
 */
export function DatePicker<R extends boolean = false>({
  range,
  value,
  defaultValue,
  onChange,
  placeholder = range ? "Pick dates" : "Pick a date",
  format = defaultFormat,
  min,
  max,
  disabledDate,
  weekStartsOn = 0,
  disabled = false,
  size = "md",
  align = "start",
  className = "",
  ...rest
}: DatePickerProps<R>) {
  const [innerVal, setInnerVal] = React.useState<PickerInput<R>>(defaultValue);
  const current = value !== undefined ? value : innerVal;
  const { start, end } = toSpan(current);
  const [open, setOpen] = React.useState(false);

  // The calendar is portaled to <body> so a clipping ancestor (a Card's overflow: hidden,
  // a scrolling table wrapper) can't crop it, and anchored to the trigger instead.
  const { anchorRef, popupRef } = useAnchoredPopup<HTMLSpanElement, HTMLDivElement>({
    open,
    align: align === "end" ? "end" : "start",
    gap: 8,
    onDismiss: () => setOpen(false),
  });

  const handle = (next: PickerValue<R>) => {
    if (value === undefined) setInnerVal(next as PickerInput<R>);
    if (onChange) onChange(next);
    setOpen(false);
  };

  return (
    <span className={["jl-datepicker", size === "sm" ? "jl-datepicker--sm" : "", className].filter(Boolean).join(" ")} ref={anchorRef} {...rest}>
      <button
        type="button"
        className="jl-datepicker__trigger"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="jl-datepicker__icon">{CalIcon}</span>
        <span className="jl-datepicker__value" data-placeholder={!start || undefined}>
          {start ? [start, end].filter((d) => d !== null).map((d) => format(d)).join(" – ") : placeholder}
        </span>
      </button>
      {open && (
        <AnchoredPortal>
          <div ref={popupRef} className="jl-datepicker__pop" role="dialog" data-align={align}>
            {window.matchMedia("(max-width: 600px)").matches ? (
              <DateWheels
                range={range}
                start={start}
                end={end}
                min={toDate(min)}
                max={toDate(max)}
                disabledDate={disabledDate}
                format={format}
                onDone={(next) => handle(next as PickerValue<R>)}
              />
            ) : (
              <Calendar<R>
                range={range}
                value={current}
                onChange={handle}
                min={min}
                max={max}
                disabledDate={disabledDate}
                weekStartsOn={weekStartsOn}
              />
            )}
          </div>
        </AnchoredPortal>
      )}
    </span>
  );
}
