import "../../check.js";
import "../../../registry/css/index.css";
import * as React from "react";
import { createRoot } from "react-dom/client";
import { AppShell } from "../../../registry/components/app-shell/react";
import { Button } from "../../../registry/components/button/react";
import { Combobox } from "../../../registry/components/combobox/react";
import { ContextMenu } from "../../../registry/components/context-menu/react";
import { DatePicker } from "../../../registry/components/date-picker/react";
import { DescriptionList } from "../../../registry/components/description-list/react";
import { Dialog } from "../../../registry/components/dialog/react";
import { Drawer } from "../../../registry/components/drawer/react";
import { DropdownMenu } from "../../../registry/components/dropdown-menu/react";
import { FileUpload } from "../../../registry/components/file-upload/react";
import { Input } from "../../../registry/components/input/react";
import { Item } from "../../../registry/components/item/react";
import { Link } from "../../../registry/components/link/react";
import { NumberInput } from "../../../registry/components/number-input/react";
import { OtpInput } from "../../../registry/components/otp-input/react";
import { Popover } from "../../../registry/components/popover/react";
import { Resizable } from "../../../registry/components/resizable/react";
import { Select } from "../../../registry/components/select/react";
import { Tabs } from "../../../registry/components/tabs/react";
import { TimePicker } from "../../../registry/components/time-picker/react";
import { Toaster, toast } from "../../../registry/components/toast/react";
import { TreeView } from "../../../registry/components/tree-view/react";

declare const check: (name: string, got: unknown, want: unknown) => void;
declare const key: (el: Element, name: string, shift?: boolean) => boolean;
declare const wait: (ms?: number) => Promise<void>;

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const press = (el: Element) => {
  el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
  (el as HTMLElement).click();
};
const log: string[] = [];
const fruit = [
  { value: "apple", label: "apple", group: "Fruit" },
  { value: "carrot", label: "carrot", group: "Veg" },
  { value: "banana", label: "banana", group: "Fruit" },
];

const tabItems = ["a", "b", "c", "d"].map((v) => ({ value: v, label: v, disabled: v === "a" || v === "c" }));

function Modal({ as: Panel, name }: { as: typeof Dialog | typeof Drawer; name: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button id={`open-${name}`} onClick={() => setOpen(true)}>Open</button>
      <Panel open={open} onClose={() => setOpen(false)} title={name}>
        <Popover trigger={<button id={`${name}-more`}>More</button>}><input id={`${name}-popup`} /></Popover>
        <button id={`${name}-last`}>Last</button>
        <button tabIndex={-1}>Not a stop</button>
      </Panel>
    </>
  );
}

function AutoFocus() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button id="open-auto" onClick={() => setOpen(true)}>Open</button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Auto"><input id="auto" autoFocus /></Dialog>
    </>
  );
}

function App() {
  const [tab, setTab] = React.useState("b");
  const [value, setValue] = React.useState<string | string[] | null>("carrot");
  const [panels, setPanels] = React.useState(2);
  return (
    <>
      <div id="combobox"><Combobox options={fruit} value={value} onChange={(v) => { log.push("combobox " + v); setValue(v); }} /></div>
      <div id="popover">
        <Popover trigger={<button>Filter</button>}>
          <div id="inner"><Combobox options={["A", "B"]} onChange={(v) => log.push("nested " + v)} /></div>
        </Popover>
      </div>
      <div id="number"><NumberInput max={10} defaultValue={5} onBlur={() => log.push("blur")} /></div>
      <div id="nan"><NumberInput value={NaN} /></div>
      <DropdownMenu trigger={<button id="menu">Menu</button>}>
        <DropdownMenu.Item id="item" onClick={() => log.push("click")} onSelect={() => log.push("select")}>One</DropdownMenu.Item>
        <DropdownMenu.Item id="disabled" disabled onSelect={() => log.push("disabled")}>Two</DropdownMenu.Item>
      </DropdownMenu>
      <form onSubmit={(e) => { e.preventDefault(); log.push("submit"); }}>
        <Select id="select" placeholder="Pick" options={["A", "B"]} />
        <Button id="button">Plain</Button>
      </form>
      <form id="login" onSubmit={(e) => e.preventDefault()}>
        <Input id="pass" type="password" revealable />
        <Input id="plain-pass" type="password" />
        <Input id="not-pass" type="email" revealable />
      </form>
      <div id="shell"><AppShell fullHeight={false} sidebar={<a href="#x">Nav</a>}>Page</AppShell></div>
      <div id="range"><DatePicker range disabledDate={(d) => d.getDate() === 12} format={(d) => String(d.getDate())} onChange={(v) => log.push(v.start.getDate() + "-" + v.end.getDate())} /></div>
      <div id="wheels"><DatePicker labels={{ day: "Hari" }} defaultValue="2024-01-31" onChange={(v) => log.push(v.getFullYear() + "-" + (v.getMonth() + 1) + "-" + v.getDate())} /></div>
      <div id="time"><TimePicker hour12 defaultValue="09:30" max="17:30" minuteStep={15} onChange={(t) => log.push(t)} /></div>
      <div id="upload"><FileUpload multiple accept=".png" maxSize={10} /></div>
      <div id="tree"><TreeView defaultSelected="b1" items={[{ id: "a", label: "A" }, { id: "b", label: "B", children: [{ id: "b1", label: "B1" }] }]} /></div>
      <button id="add" onClick={() => setPanels(3)}>Add</button>
      <div id="resizable" style={{ width: 600 }}>
        <Resizable>{Array.from({ length: panels }, (_, i) => <Resizable.Panel key={i}>{i}</Resizable.Panel>)}</Resizable>
      </div>
      <DescriptionList id="facts">
        <DescriptionList.Item label="Node">22</DescriptionList.Item>
        <DescriptionList.Item label="Domain">{undefined}</DescriptionList.Item>
      </DescriptionList>
      <Link id="link" href="#x">In</Link>
      <Link id="link-out" href="#x" external>Out</Link>
      <OtpInput id="pin" aria-label="PIN" length={4} conceal />
      <OtpInput id="mask" aria-label="Invite" mask="@@@-#*" onComplete={(v) => log.push("mask " + v)} />
      <OtpInput id="otp" aria-label="Code" onComplete={(v) => log.push("otp " + v)} />
      <ContextMenu label="File actions" trigger={<><button id="ctx-row">Report</button><input id="ctx-field" /></>}>
        <ContextMenu.Item id="ctx-item" onSelect={() => log.push("ctx")}>Rename</ContextMenu.Item>
      </ContextMenu>
      <Item id="row-plain" title="Plain" />
      <Item id="row-on" title="On" onClick={() => log.push("row")} />
      <Item id="row-off" title="Off" disabled onClick={() => log.push("off")} />
      <Item id="row-off-link" title="Off" href="#x" disabled onClick={() => log.push("off link")} />
      <Modal as={Dialog} name="dialog" />
      <Modal as={Drawer} name="drawer" />
      <React.StrictMode><AutoFocus /></React.StrictMode>
      <Tabs id="tabs" items={tabItems} value={tab} onChange={(v) => { log.push("tab " + v); setTab(v); }} />
      <Toaster />
    </>
  );
}

createRoot($("#root")).render(<App />);
await wait(100);

const reveal = $<HTMLButtonElement>("#login .jl-input-reveal");
const secret = $<HTMLInputElement>("#pass");
const states = [secret.type];
reveal.click();
await wait();
states.push(secret.type, reveal.getAttribute("aria-pressed")!);
$<HTMLFormElement>("#login").requestSubmit();
await wait();
states.push(secret.type, reveal.getAttribute("aria-pressed")!);
check("Input shows the password and hides it again on submit", states, ["password", "text", "true", "password", "false"]);
check("Input adds the button only when asked", document.querySelectorAll("#plain-pass ~ button, #not-pass ~ button").length, 0);

const skip = $("#shell .jl-appshell__skip");
const hash = location.hash;
skip.click();
check(
  "AppShell's skip link comes first and focuses the content",
  [$("#shell .jl-appshell").firstElementChild === skip, document.activeElement!.classList.contains("jl-appshell__content"), location.hash === hash],
  [true, true, true]
);

const realMedia = window.matchMedia;
const phone = (on: boolean) => {
  window.matchMedia = (q) => (q.includes("600px") ? ({ matches: on } as MediaQueryList) : realMedia.call(window, q));
};
phone(false);
$("#range button").click();
await wait();
const day = (n: number) => [...document.querySelectorAll<HTMLElement>(".jl-datepicker__pop .jl-cal__day:not([data-outside])")][n - 1];
day(20).click();
await wait();
const half = [log.length, !!day(20)];
day(10).click();
await wait();
const text = $("#range .jl-datepicker__value").textContent;
$("#range button").click();
await wait();
check(
  "DatePicker range reports once, in order, then closes and highlights the span",
  [half, log.splice(0), text, document.querySelectorAll(".jl-cal__day[data-in-range]").length, day(10).dataset.rangeStart, day(20).dataset.rangeEnd],
  [[0, true], ["10-20"], "10 – 20", 9, "true", "true"]
);
const at = () => document.activeElement!.getAttribute("aria-label")!;
const keyed: string[] = [];
for (const k of ["ArrowRight", "ArrowRight", "ArrowDown", "Home", "End", "PageDown"]) {
  key(document.activeElement!, k);
  await wait();
  keyed.push(at());
}
const from = new Date(new Date().getFullYear(), new Date().getMonth(), 10);
const shift = (by: number) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + by);
const sunday = 10 - shift(10).getDay();
const saturday = shift(sunday + 6);
const last = new Date(saturday.getFullYear(), saturday.getMonth() + 1, saturday.getDate());
check(
  "Calendar moves with the keys, skips disabled days, and has one Tab stop",
  [keyed, document.querySelectorAll('.jl-datepicker__pop .jl-cal__day[tabindex="0"]').length],
  [[shift(1), shift(3), shift(10), shift(sunday), saturday, last].map((d) => d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" })), 1]
);
const movedIn = $<HTMLElement>(".jl-datepicker__pop").contains(document.activeElement);
key(document.body, "Escape");
await wait();
check("DatePicker moves focus into the calendar and Escape gives it back", [movedIn, document.activeElement === $("#range button")], [true, true]);

phone(true);
$("#wheels button").click();
await wait(50);
const [dayWheel, monthWheel] = document.querySelectorAll(".jl-wheels__col");
check("DatePicker takes your own words and keeps the rest", [dayWheel, monthWheel].map((w) => w.getAttribute("aria-label")), ["Hari", "Month"]);
const middle = () => dayWheel.querySelector('[aria-selected="true"]')!.textContent;
key(monthWheel, "ArrowDown");
await wait(50);
const february = middle();
key(monthWheel, "ArrowDown");
await wait(50);
const march = middle();
dayWheel.scrollTop = 44 * 4;
dayWheel.dispatchEvent(new Event("scroll")); // the browser sends none while the tab is hidden
await wait(50);
const unsaved = log.length;
$(".jl-wheels__done").click();
await wait();
check(
  "DatePicker shows wheels on phones and reports on Done",
  [february, march, unsaved, log.splice(0), !!$(".jl-wheels")],
  ["29", "31", 0, ["2024-3-5"], false]
);
window.matchMedia = realMedia;

$("#time button").focus();
$("#time button").click();
await wait(50);
const [hourWheel, minuteWheel, halfWheel] = document.querySelectorAll(".jl-timepicker__pop .jl-wheels__col");
const inside = document.activeElement === hourWheel;
key(halfWheel, "ArrowDown");
await wait(50);
const late = $(".jl-wheels__done") as HTMLButtonElement;
const blocked = late.disabled;
key(hourWheel, "Home");
await wait(50);
key(minuteWheel, "ArrowDown");
await wait(50);
late.click();
await wait(50);
check(
  "TimePicker focuses the wheels, respects max, and reports 24-hour time on Done",
  [inside, blocked, log.splice(0), !!$(".jl-timepicker__pop"), document.activeElement === $("#time button")],
  [true, true, ["12:45"], false, true]
);

const input = $<HTMLInputElement>("#combobox input");
key(input, "Enter");
check("Enter on a closed combobox keeps the value", log.splice(0), []);
key(input, "ArrowDown");
await wait();
key(input, "ArrowDown");
await wait();
const lit = $('.jl-combobox__opt[data-active="true"]').textContent;
key(input, "Enter");
await wait();
check("Enter picks the highlighted option", log.splice(0), ["combobox " + lit]);

press($("#popover button"));
await wait();
press($("#inner .jl-combobox__control"));
await wait();
press(document.querySelectorAll(".jl-combobox__opt")[1]);
await wait();
check("choosing in a nested popup keeps the popover open", [log.splice(0), !!$("#inner")], [["nested B"], true]);
key(document.body, "Escape");
await wait();
check("Escape closes the popover", !!$("#inner"), false);

const number = $<HTMLInputElement>("#number input");
Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(number, "99");
number.dispatchEvent(new Event("input", { bubbles: true }));
number.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
await wait();
check("NumberInput clamps with an onBlur of your own", [number.value, log.splice(0)], ["10", ["blur"]]);
check("NumberInput shows NaN as empty", $<HTMLInputElement>("#nan input").value, "");

press($("#menu"));
await wait();
$("#disabled").click();
$("#item").click();
await wait();
check("menu items run your onClick and onSelect, not when disabled", log.splice(0), ["click", "select"]);

const ask = (s: string, x = 0, y = 0) =>
  !$(s).dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: x, clientY: y }));
const ctxMenu = () => $('[aria-label="File actions"]');
const [px, py] = [60, 40];
$("#ctx-row").focus({ preventScroll: true });
const taken = ask("#ctx-row", px, py);
await wait();
const spot = ctxMenu().style;
check(
  "ContextMenu opens at the pointer with the first item focused",
  [taken, spot.left, spot.top, document.activeElement!.id],
  [true, px + "px", py + "px", "ctx-item"]
);
$("#ctx-item").click();
await wait();
check("a ContextMenu item runs, closes the menu and returns focus", [log.splice(0), !!ctxMenu(), document.activeElement!.id], [["ctx"], false, "ctx-row"]);
check("ContextMenu leaves text fields alone", [ask("#ctx-field"), !!ctxMenu()], [false, false]);
$("#ctx-row").dispatchEvent(new KeyboardEvent("keydown", { key: "F10", shiftKey: true, bubbles: true, cancelable: true }));
await wait();
const byKey = !!ctxMenu();
key(document.activeElement!, "Tab");
await wait();
const afterTab = !!ctxMenu();
const touch = (type: string, x: number) =>
  $("#ctx-row").dispatchEvent(new PointerEvent(type, { pointerType: "touch", isPrimary: true, bubbles: true, clientX: x, clientY: py }));
touch("pointerdown", px);
touch("pointermove", px + 40);
await wait(550);
const afterScroll = !!ctxMenu();
touch("pointerdown", px);
await wait(550);
const afterHold = !!ctxMenu();
key(document.body, "Escape");
await wait();
check(
  "ContextMenu opens from the keyboard and a long press, not a scroll",
  [byKey, afterTab, afterScroll, afterHold, !!ctxMenu()],
  [true, false, false, true, false]
);

const row = (id: string) => $("#row-" + id);
for (const id of ["off", "off-link", "on"]) row(id).click();
check(
  "Item picks its element and ignores clicks when disabled",
  [row("plain").tagName, row("off-link").tagName, row("on").tagName, (row("off") as HTMLButtonElement).disabled, row("off-link").hasAttribute("href"), log.splice(0)],
  ["DIV", "A", "BUTTON", true, false, ["row"]]
);

check(
  "DescriptionList pairs labels with values and marks an empty one",
  [...document.querySelectorAll("#facts dd")].map((dd) => [dd.previousElementSibling!.textContent, dd.textContent, getComputedStyle(dd, "::before").content]),
  [["Node", "22", "none"], ["Domain", "", '"—"']]
);

check(
  "Link opens a new tab and says so only when external",
  ["#link", "#link-out"].map((s) => [$(s).getAttribute("target"), $(s).getAttribute("rel"), $(s + " svg")?.getAttribute("aria-label") ?? null]),
  [[null, null, null], ["_blank", "noopener", "(opens in a new tab)"]]
);

const otpType = (text: string, id = "#otp") => {
  const el = $<HTMLInputElement>(id);
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(el, text);
  el.dispatchEvent(new Event("input", { bubbles: true }));
};
const otpPaste = (text: string) => {
  const data = new DataTransfer();
  data.setData("text", text);
  $("#otp").dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
};
otpType("12a");
await wait();
const partial = $<HTMLInputElement>("#otp").value;
otpPaste("123-456");
await wait();
otpPaste("987 654");
await wait();
otpType("9876543");
await wait();
check("OtpInput conceals a PIN only when asked", [$<HTMLInputElement>("#pin").type, $<HTMLInputElement>("#otp").type], ["password", "text"]);
check("OtpInput keeps digits, replaces on paste, and completes once per code", [partial, $<HTMLInputElement>("#otp").value, log.splice(0)], ["12", "987654", ["otp 123456", "otp 987654"]]);
otpType("1ab-c-x9z!", "#mask");
await wait();
check(
  "OtpInput follows its mask and leaves separators out",
  [$<HTMLInputElement>("#mask").value, log.splice(0), $("#mask").closest(".jl-otp")!.querySelectorAll(".jl-otp__cell").length, $<HTMLInputElement>("#mask").validity.valid],
  ["abc9z", ["mask abc9z"], 5, true]
);

check("Select starts on its placeholder", $<HTMLSelectElement>("#select").value, "");
$("#button").click();
check("Button does not submit a form", log.splice(0), []);

for (const name of ["a.png", "b.png", "c.exe"]) {
  const data = new DataTransfer();
  data.items.add(new File(["x"], name));
  $("#upload .jl-upload__zone").dispatchEvent(new DragEvent("drop", { dataTransfer: data, bubbles: true, cancelable: true }));
}
await wait();
check(
  "upload appends and rejects by type",
  [...document.querySelectorAll<HTMLElement>("#upload li")].map((li) => li.dataset.status),
  ["done", "done", "error"]
);

check("tree tab stop is a visible row", [...document.querySelectorAll('#tree [tabindex="0"]')].map((n) => n.textContent), ["A"]);

$("#add").click();
await wait();
check(
  "an added panel gets an equal share",
  new Set([...document.querySelectorAll<HTMLElement>("#resizable .jl-resizable__panel")].map((p) => p.offsetWidth)).size,
  1
);

const focused = () => document.activeElement!.id || document.activeElement!.className || document.activeElement!.tagName;
for (const name of ["dialog", "drawer"]) {
  $(`#open-${name}`).focus();
  $(`#open-${name}`).click();
  await wait();
  const close = `jl-${name}__close`;
  check(`${name} takes focus on open`, focused(), close);
  key(document.activeElement!, "Tab", true);
  check(`${name}: Shift+Tab wraps to the last control`, focused(), `${name}-last`);
  key(document.activeElement!, "Tab");
  check(`${name}: Tab wraps, past a tab that is not a Tab stop`, focused(), close);
  check(`${name}: Tab in the middle is left to the browser`, key(document.activeElement!, "Tab"), true);

  press($(`#${name}-more`));
  await wait();
  $(`#${name}-last`).focus();
  key(document.activeElement!, "Tab");
  check(`${name}: Tab reaches a popup opened from it`, focused(), `${name}-popup`);
  key(document.activeElement!, "Tab");
  check(`${name}: Tab goes back from the popup`, focused(), close);
  key(document.activeElement!, "Tab", true);
  check(`${name}: Shift+Tab goes into the popup`, focused(), `${name}-popup`);
  key(document.activeElement!, "Escape");
  await wait();
  check(`${name}: Escape closes only the popup`, [!!$(`#${name}-popup`), !!$(`.jl-${name}`)], [false, true]);
  key(document.body, "Tab");
  check(`${name}: Tab recovers focus lost with the popup`, focused(), close);

  key(document.activeElement!, "Escape");
  await wait();
  check(`${name} gives focus back on close`, [!!$(`.jl-${name}`), focused()], [false, `open-${name}`]);
}
$("#open-auto").focus();
$("#open-auto").click();
await wait();
check("a dialog keeps focus on an autofocused field", focused(), "auto");
key(document.activeElement!, "Escape");
await wait();
check("and still gives focus back", focused(), "open-auto");

const strip = $("#tabs");
const tabStops = () => [...strip.querySelectorAll<HTMLElement>('.jl-tab[tabindex="0"]')].map((t) => t.textContent!.trim());
const arrow = async (name: string) => {
  key(document.activeElement!, name);
  await wait();
  return document.activeElement!.textContent!.trim();
};
check("Tabs has one tab stop, the selected tab", tabStops(), ["b"]);
strip.querySelectorAll<HTMLElement>(".jl-tab")[1]!.focus();
check(
  "Tabs keys move, wrap and skip disabled tabs",
  [await arrow("ArrowRight"), await arrow("ArrowRight"), await arrow("ArrowLeft"), await arrow("ArrowUp"), await arrow("ArrowDown"), await arrow("Home"), await arrow("End")],
  ["d", "b", "d", "b", "d", "b", "d"]
);
check("Tabs selects the tab it moves to", [tabStops(), strip.querySelector('[aria-selected="true"]')!.textContent!.trim(), log.splice(0)], [["d"], "d", ["d", "b", "d", "b", "d", "b", "d"].map((t) => "tab " + t)]);

let done!: (v: unknown) => void;
toast.promise(new Promise((r) => (done = r)), { loading: "Loading", success: "Saved" });
await wait();
$(".jl-toast__close").click();
await wait(300);
done(1);
await wait(50);
check("a dismissed promise toast stays away", document.querySelectorAll(".jl-toast").length, 0);
