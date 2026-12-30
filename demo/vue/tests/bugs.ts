import "../../check.js";
import "../../../registry/css/index.css";
import { createApp, defineComponent, Fragment, h, ref } from "vue";
import { AppShell } from "../../../registry/components/app-shell/vue";
import { Avatar, AvatarGroup } from "../../../registry/components/avatar/vue";
import { Button } from "../../../registry/components/button/vue";
import { Combobox } from "../../../registry/components/combobox/vue";
import { ContextMenu, ContextMenuItem } from "../../../registry/components/context-menu/vue";
import { DatePicker, type DateRange } from "../../../registry/components/date-picker/vue";
import { DescriptionList, DescriptionListItem } from "../../../registry/components/description-list/vue";
import { Dialog } from "../../../registry/components/dialog/vue";
import { Drawer } from "../../../registry/components/drawer/vue";
import { FileUpload } from "../../../registry/components/file-upload/vue";
import { Input } from "../../../registry/components/input/vue";
import { Item } from "../../../registry/components/item/vue";
import { Link } from "../../../registry/components/link/vue";
import { OtpInput } from "../../../registry/components/otp-input/vue";
import { Popover } from "../../../registry/components/popover/vue";
import { Resizable, ResizablePanel } from "../../../registry/components/resizable/vue";
import { ScrollArea } from "../../../registry/components/scroll-area/vue";
import { SidebarItem, Sidebar } from "../../../registry/components/sidebar/vue";
import { Tabs } from "../../../registry/components/tabs/vue";
import { TimePicker } from "../../../registry/components/time-picker/vue";
import { Toaster, toast } from "../../../registry/components/toast/vue";
import { TreeView } from "../../../registry/components/tree-view/vue";

declare const check: (name: string, got: unknown, want: unknown) => void;
declare const key: (el: Element, name: string, shift?: boolean) => boolean;
declare const wait: (ms?: number) => Promise<void>;

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const press = (el: Element) => {
  el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
  (el as HTMLElement).click();
};
const log: string[] = [];
const variant = ref<"primary" | "danger">("primary");
const open = ref(true);
const value = ref("carrot");
const dates = ref<DateRange | null>(null);
const panels = ref(3);
const label = ref("first");
const fruit = [
  { value: "apple", label: "apple", group: "Fruit" },
  { value: "carrot", label: "carrot", group: "Veg" },
  { value: "banana", label: "banana", group: "Fruit" },
];

const tab = ref("b");
const tabItems = ["a", "b", "c", "d"].map((v) => ({ value: v, label: v, disabled: v === "a" || v === "c" }));

const Modal = defineComponent((p: { name: "dialog" | "drawer" }) => {
  const open = ref(false);
  return () => [
    h("button", { id: `open-${p.name}`, onClick: () => (open.value = true) }, "Open"),
    h(p.name === "dialog" ? Dialog : Drawer, { open: open.value, title: p.name, onClose: () => (open.value = false) }, () => [
      h(Popover, null, { trigger: () => h("button", { id: `${p.name}-more` }, "More"), default: () => h("input", { id: `${p.name}-popup` }) }),
      h("button", { id: `${p.name}-last` }, "Last"),
      h("button", { tabindex: -1 }, "Not a stop"),
    ]),
  ];
}, { props: ["name"] });

const AutoFocus = defineComponent(() => {
  const open = ref(false);
  return () => [
    h("button", { id: "open-auto", onClick: () => (open.value = true) }, "Open"),
    h(Dialog, { open: open.value, title: "Auto", onClose: () => (open.value = false) }, () =>
      h("input", { id: "auto", onVnodeMounted: (v) => (v.el as HTMLElement).focus() })
    ),
  ];
});

const App = defineComponent(() => () => [
  h(Button, { id: "button", variant: variant.value }, () => "Save"),
  h("div", { id: "input" }, h(Input, { id: "email", class: "mine", "aria-label": label.value, onClick: () => log.push("click") })),
  h("form", { id: "login", onSubmit: (e: Event) => e.preventDefault() }, [
    h(Input, { id: "pass", type: "password", revealable: true }),
    h(Input, { id: "plain-pass", type: "password" }),
    h(Input, { id: "not-pass", type: "email", revealable: true }),
  ]),
  h("div", { id: "combobox" }, h(Combobox, {
    options: fruit,
    modelValue: value.value,
    "onUpdate:modelValue": (v: unknown) => { log.push("combobox " + v); value.value = v as string; },
  })),
  h("div", { id: "popover" }, h(Popover, null, {
    trigger: () => h("button", "Filter"),
    default: () => h("div", { id: "inner" }, h(Combobox, { options: ["A", "B"], "onUpdate:modelValue": (v: unknown) => log.push("nested " + v) })),
  })),
  h("div", { id: "avatars" }, h(AvatarGroup, { max: 2 }, () => h(Fragment, [1, 2, 3, 4].map((i) => h(Avatar, { key: i, name: "N " + i }))))),
  h("div", { id: "scroll" }, h(ScrollArea, { maxHeight: 80 }, () => h("div", { style: "height: 300px" }))),
  h("div", { id: "shell" }, h(AppShell, { fullHeight: false }, { sidebar: () => h("a", { href: "#x" }, "Nav"), default: () => "Page" })),
  h("div", { id: "range" }, h(DatePicker<true>, {
    range: true,
    disabledDate: (d: Date) => d.getDate() === 12,
    modelValue: dates.value,
    format: (d: Date) => String(d.getDate()),
    "onUpdate:modelValue": (v: DateRange) => { log.push(v.start.getDate() + "-" + v.end.getDate()); dates.value = v; },
  })),
  h("div", { id: "wheels" }, h(DatePicker, { labels: { day: "Hari" }, modelValue: "2024-01-31", "onUpdate:modelValue": (v: Date) => log.push(v.getFullYear() + "-" + (v.getMonth() + 1) + "-" + v.getDate()) })),
  h("div", { id: "time" }, h(TimePicker, { hour12: true, modelValue: "09:30", max: "17:30", minuteStep: 15, "onUpdate:modelValue": (t: string) => log.push(t) })),
  h("div", { id: "upload" }, h(FileUpload, { multiple: true, accept: ".png" })),
  h("div", { id: "tree" }, h(TreeView, { defaultSelected: "b1", items: [{ id: "a", label: "A" }, { id: "b", label: "B", children: [{ id: "b1", label: "B1" }] }] })),
  h("div", { id: "resizable", style: "width: 600px" }, h(Resizable, null, () => Array.from({ length: panels.value }, (_, i) => h(ResizablePanel, { key: i }, () => i)))),
  h(Sidebar, null, () => h(SidebarItem, { id: "side", label: "Off", disabled: true, onClick: () => log.push("sidebar") })),
  h(Dialog, { open: open.value, title: "Hi", onClose: () => (open.value = false) }, () => "x"),
  h(DescriptionList, { id: "facts" }, () => [
    h(DescriptionListItem, { label: "Node" }, () => "22"),
    h(DescriptionListItem, { label: "Domain" }, () => ""),
  ]),
  h(Link, { id: "link", href: "#x" }, () => "In"),
  h(Link, { id: "link-out", href: "#x", external: true }, () => "Out"),
  h(OtpInput, { id: "pin", "aria-label": "PIN", length: 4, conceal: true }),
  h(OtpInput, { id: "mask", "aria-label": "Invite", mask: "@@@-#*", onComplete: (v: string) => log.push("mask " + v) }),
  h(OtpInput, { id: "otp", "aria-label": "Code", onComplete: (v: string) => log.push("otp " + v) }),
  h(ContextMenu, { label: "File actions" }, {
    trigger: () => [h("button", { id: "ctx-row" }, "Report"), h("input", { id: "ctx-field" })],
    default: () => h(ContextMenuItem, { id: "ctx-item", onSelect: () => log.push("ctx") }, () => "Rename"),
  }),
  h(Item, { id: "row-plain", title: "Plain" }),
  h(Item, { id: "row-on", title: "On", onClick: () => log.push("row") }),
  h(Item, { id: "row-off", title: "Off", disabled: true, onClick: () => log.push("off") }),
  h(Item, { id: "row-off-link", title: "Off", href: "#x", disabled: true, onClick: () => log.push("off link") }),
  h(Modal, { name: "dialog" }),
  h(Modal, { name: "drawer" }),
  h(AutoFocus),
  h(Tabs, { id: "tabs", items: tabItems, modelValue: tab.value, "onUpdate:modelValue": (v: string) => { log.push("tab " + v); tab.value = v; } }),
  h(Toaster),
]);
createApp(App).mount("#root");
await wait(100);

key(document.body, "Escape");
await wait();
check("a dialog that starts open closes on Escape", open.value, false);

variant.value = "danger";
label.value = "second";
await wait();
check("Button follows its variant", $("#button").classList.contains("jl-btn--danger"), true);
$("#email").click();
check("Input puts attributes on the input once", [document.querySelectorAll("#email").length, $("#email").tagName, log.splice(0)], [1, "INPUT", ["click"]]);
check("Input keeps class on the wrapper", !!$("#input > .jl-input-wrap.mine"), true);
check("Input attributes stay reactive", $("#email").getAttribute("aria-label"), "second");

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
  el.value = text;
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

const input = $<HTMLInputElement>("#combobox input");
key(input, "Enter");
check("Enter on a closed combobox keeps the value", log.splice(0), []);
key(input, "ArrowDown");
await wait();
key(input, "ArrowDown");
await wait();
const options = [...document.querySelectorAll<HTMLElement>(".jl-combobox__opt")];
check("arrow keys follow the drawn order", options.findIndex((o) => o.dataset.active === "true"), 1);
key(input, "Enter");
await wait();
check("Enter picks the highlighted option", log.splice(0), ["combobox banana"]);

press($("#popover button"));
await wait();
press($("#inner .jl-combobox__control"));
await wait();
press(document.querySelectorAll(".jl-combobox__opt")[1]!);
await wait();
check("choosing in a nested popup keeps the popover open", [log.splice(0), !!$("#inner")], [["nested B"], true]);
key(document.body, "Escape");
await wait();
check("Escape closes the popover", !!$("#inner"), false);

check("AvatarGroup counts a v-for", document.querySelectorAll("#avatars .jl-avatar").length, 2);
check("ScrollArea takes a number", $("#scroll").offsetHeight, 80);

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

panels.value = 2;
await wait();
check(
  "removing a panel removes its handle",
  [document.querySelectorAll("#resizable .jl-resizable__panel").length, document.querySelectorAll("#resizable .jl-resizable__handle").length],
  [2, 1]
);

$("#side").click();
check("a disabled sidebar item does nothing", log.splice(0), []);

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

toast.promise(Promise.resolve(1), { loading: "Loading", success: "Saved" });
await wait(100);
check("a promise toast resolves", $(".jl-toast").textContent!.includes("Saved"), true);
await wait(5000);
check("and then goes away", document.querySelectorAll(".jl-toast").length, 0);
