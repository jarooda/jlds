<script setup lang="ts">
import { computed, ref, useAttrs, useSlots, watch, type StyleValue } from "vue";

defineOptions({ inheritAttrs: false });
const attrs = useAttrs();
// `class` and `style` go on the wrapper, the rest on the control. Called from the template
// because attrs aren't reactive in a computed.
const canReveal = () => props.revealable && attrs.type === "password";
const controlAttrs = () => ({
  // A spell checker may send what it reads to a server.
  ...(canReveal() && { spellcheck: false, autocapitalize: "none" }),
  ...attrs,
  type: (canReveal() && shown.value ? "text" : attrs.type) as string | undefined,
  class: undefined,
  style: undefined,
});

type InputSize = "sm" | "md" | "lg";

const props = withDefaults(
  defineProps<{
    size?: InputSize;
    invalid?: boolean;
    disabled?: boolean;
    modelValue?: string | number;
    /** Inline text before the field (e.g. "https://"). Or use the `prefix` slot. */
    prefix?: string;
    /** Inline text after the field (e.g. ".dev", a unit). Or use the `suffix` slot. */
    suffix?: string;
    /** Show a clear (×) button when the value is non-empty. @default false */
    clearable?: boolean;
    /** Show a show/hide button on a `type="password"` field. @default false */
    revealable?: boolean;
    /** Name of the show/hide button for screen readers. */
    revealLabel?: string;
  }>(),
  { size: "md", invalid: false, disabled: false, modelValue: "", prefix: undefined, suffix: undefined, revealLabel: "Show password" }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  clear: [];
}>();

const slots = useSlots();

const showClear = computed(
  () => props.clearable && !props.disabled && props.modelValue != null && props.modelValue !== ""
);

const shown = ref(false);
const revealRef = ref<HTMLButtonElement | null>(null);
// Hide it again on submit, so the browser doesn't remember the password as plain text.
watch(shown, (isShown, _, onCleanup) => {
  const form = revealRef.value?.form;
  if (!isShown || !form) return;
  const hide = () => (shown.value = false);
  form.addEventListener("submit", hide);
  onCleanup(() => form.removeEventListener("submit", hide));
});

function onInput(event: Event) {
  emit("update:modelValue", (event.target as HTMLInputElement).value);
}
function onClear() {
  emit("update:modelValue", "");
  emit("clear");
}
</script>

<template>
  <div
    class="jl-input-wrap"
    :class="[`jl-input-wrap--${props.size}`, $attrs.class]"
    :style="$attrs.style as StyleValue"
    :data-invalid="props.invalid || undefined"
    :data-disabled="props.disabled || undefined"
  >
    <span v-if="slots.icon" class="jl-input-adorn"><slot name="icon" /></span>
    <span v-if="slots.prefix || props.prefix" class="jl-input-affix"><slot name="prefix">{{ props.prefix }}</slot></span>
    <input
      class="jl-input"
      :value="props.modelValue"
      :disabled="props.disabled"
      :aria-invalid="props.invalid || undefined"
      v-bind="controlAttrs()"
      @input="onInput"
    />
    <button
      v-if="showClear"
      type="button"
      class="jl-input-clear"
      aria-label="Clear"
      tabindex="-1"
      @click="onClear"
    >
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    </button>
    <span v-if="slots.suffix || props.suffix" class="jl-input-affix"><slot name="suffix">{{ props.suffix }}</slot></span>
    <span v-if="slots.trailing" class="jl-input-adorn"><slot name="trailing" /></span>
    <!-- mousedown.prevent keeps focus, and the phone keyboard, in the field -->
    <button
      v-if="canReveal()"
      ref="revealRef"
      type="button"
      class="jl-input-reveal"
      :aria-label="props.revealLabel"
      :aria-pressed="shown"
      :disabled="props.disabled"
      @mousedown.prevent
      @click="shown = !shown"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
        <path class="jl-input-reveal__slash" d="M4 4l16 16" />
      </svg>
    </button>
  </div>
</template>

<style src="./input.css"></style>
