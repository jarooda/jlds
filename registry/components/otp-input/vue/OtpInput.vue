<script setup lang="ts">
import { computed, ref, useAttrs, watch, type StyleValue } from "vue";

defineOptions({ inheritAttrs: false });
const attrs = useAttrs();
// `class` and `style` go on the wrapper, the rest on the control. Called from the template
// because attrs aren't reactive in a computed.
const controlAttrs = () => ({ ...attrs, class: undefined, style: undefined });

const props = withDefaults(
  defineProps<{
    /** Number of digits. Ignored when `mask` is set. */
    length?: number;
    /** What each cell accepts: `#` digit, `@` letter, `*` either. Anything else separates cells. */
    mask?: string;
    modelValue?: string;
    /** Show dots instead of characters, for a PIN. */
    conceal?: boolean;
    invalid?: boolean;
  }>(),
  { length: 6, mask: undefined, modelValue: "", conceal: false, invalid: false }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  /** The last cell is filled in, by typing, paste, or autofill. */
  complete: [value: string];
}>();

const current = ref(props.modelValue);
watch(() => props.modelValue, (v) => (current.value = v));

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

const cells = computed(() => parseMask(props.mask ?? "#".repeat(props.length)));
const digitsOnly = computed(() => !/[@*]/.test(props.mask ?? ""));

function commit(next: string) {
  if (next === current.value) return;
  current.value = next;
  emit("update:modelValue", next);
  if (next.length === cells.value.length) emit("complete", next);
}

function onInput(e: Event) {
  const el = e.target as HTMLInputElement;
  const next = fit(el.value, cells.value);
  if (el.value !== next) {
    const caret = fit(el.value.slice(0, el.selectionStart ?? undefined), cells.value).length;
    el.value = next;
    el.setSelectionRange(caret, caret);
  }
  commit(next);
}

function onPaste(e: ClipboardEvent) {
  const code = fit(e.clipboardData?.getData("text") ?? "", cells.value);
  if (e.defaultPrevented || (e.target as HTMLInputElement).readOnly || code.length < cells.value.length) return;
  // A whole code replaces what is there, wherever the caret is.
  e.preventDefault();
  commit(code);
}
</script>

<template>
  <div
    :class="['jl-otp', $attrs.class]"
    :style="[{ '--length': cells.length }, $attrs.style as StyleValue]"
    :data-invalid="invalid || undefined"
  >
    <div class="jl-otp__cells" aria-hidden="true">
      <span v-for="(cell, i) in cells" :key="i" class="jl-otp__cell" :data-after="cell.after || undefined" />
    </div>
    <input
      class="jl-otp__input"
      :type="conceal ? 'password' : 'text'"
      :inputmode="digitsOnly ? 'numeric' : 'text'"
      :autocapitalize="digitsOnly ? undefined : 'characters'"
      spellcheck="false"
      autocomplete="one-time-code"
      :pattern="cells.map((c) => c.accepts).join('')"
      :aria-invalid="invalid || undefined"
      v-bind="controlAttrs()"
      :value="current"
      @input="onInput"
      @paste="onPaste"
    />
  </div>
</template>

<style src="./otp-input.css"></style>
