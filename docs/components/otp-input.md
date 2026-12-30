# OTP Input

A field for one-time codes, such as two-step sign-in or a code sent by email. It looks like separate
cells but is one real input, so typing, pasting, and the code suggestion from a text message all work.
It accepts digits, or the pattern you set with `mask`.

```bash
npx @jarooda/jlds add otp-input
```

## Usage

Put it in a [Field](/components/field) so it has a visible label. Use `onComplete` (React),
`@complete` (Vue), or the `jl-otp:complete` event (HTML) to check the code as soon as the last cell
is filled.

<Preview src="/preview/otp-input/usage.html" />

::: code-group

```html [HTML]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/field.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/otp-input.css">

<div class="jl-field">
  <label class="jl-field__label" for="code">Verification code</label>
  <div class="jl-otp">
    <div class="jl-otp__cells" aria-hidden="true">
      <span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span>
    </div>
    <input id="code" class="jl-otp__input" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" aria-describedby="code-hint" />
  </div>
  <div class="jl-field__hint" id="code-hint">We sent a 6-digit code to ada@example.com.</div>
</div>

<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/core.js"></script>
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/otp-input.js"></script>
<script>
  document.addEventListener("jl-otp:complete", (e) => verify(e.detail.value))
</script>
```

```vue [Vue]
<script setup lang="ts">
import { ref } from "vue"
import { Field } from "@/components/ui/field"
import { OtpInput } from "@/components/ui/otp-input"

const code = ref("")
</script>

<template>
  <Field label="Verification code" html-for="code" hint="We sent a 6-digit code to ada@example.com.">
    <OtpInput id="code" v-model="code" @complete="verify" />
  </Field>
</template>
```

```tsx [React]
import { Field } from "@/components/ui/field"
import { OtpInput } from "@/components/ui/otp-input"

const [code, setCode] = useState("")

<Field label="Verification code" htmlFor="code" hint="We sent a 6-digit code to ada@example.com.">
  <OtpInput id="code" value={code} onChange={setCode} onComplete={verify} />
</Field>
```

:::

## While checking

Set `readOnly` while you check the code. Unlike `disabled`, it keeps the keyboard focus in the field,
so people can correct the code right away if it is wrong.

<Preview src="/preview/otp-input/checking.html" />

::: code-group

```html [HTML]
<div class="jl-field">
  <label class="jl-field__label" for="code-busy">Verification code</label>
  <div class="jl-otp">
    <div class="jl-otp__cells" aria-hidden="true">
      <span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span>
    </div>
    <input id="code-busy" class="jl-otp__input" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" value="482913" readonly aria-busy="true" />
  </div>
  <div class="jl-field__hint" role="status">Checking the code…</div>
</div>
```

```vue [Vue]
<template>
  <Field label="Verification code" html-for="code" :hint="checking ? 'Checking the code…' : undefined">
    <OtpInput id="code" v-model="code" :readonly="checking" :aria-busy="checking" @complete="verify" />
  </Field>
</template>
```

```tsx [React]
<Field label="Verification code" htmlFor="code" hint={checking && "Checking the code…"}>
  <OtpInput id="code" value={code} onChange={setCode} onComplete={verify} readOnly={checking} aria-busy={checking} />
</Field>
```

:::

## Error

Say what went wrong and what to do next. Keep the code, so people can see and fix a typo.

<Preview src="/preview/otp-input/error.html" />

::: code-group

```html [HTML]
<div class="jl-field">
  <label class="jl-field__label" for="code-error">Verification code</label>
  <div class="jl-otp" data-invalid="true">
    <div class="jl-otp__cells" aria-hidden="true">
      <span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span>
    </div>
    <input id="code-error" class="jl-otp__input" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" value="482913" aria-invalid="true" aria-describedby="code-error-msg" />
  </div>
  <div class="jl-field__error" id="code-error-msg" role="alert">That code has expired. Request a new one.</div>
</div>
```

```vue [Vue]
<template>
  <Field label="Verification code" html-for="code" error="That code has expired. Request a new one.">
    <OtpInput id="code" v-model="code" invalid />
  </Field>
</template>
```

```tsx [React]
<Field label="Verification code" htmlFor="code" error="That code has expired. Request a new one.">
  <OtpInput id="code" value={code} onChange={setCode} invalid />
</Field>
```

:::

## Mask

Set `mask` when a code has letters or groups. The symbols are the same as in
[Maska](https://beholdr.github.io/maska/):

| Symbol | Accepts |
|---|---|
| `#` | A digit |
| `@` | A letter |
| `*` | A letter or a digit |

Any other character, such as `-`, is a separator. It shows between the cells and is not part of the
value: with `@@@-###`, the value is `ABC123`. `mask` also sets the number of cells, so leave out
`length`. In HTML, set `data-mask`, and put the separator in `data-after` on the cell before it.

Letters keep the case people type. If your codes ignore case, compare them that way on the server.

<Preview src="/preview/otp-input/mask.html" />

::: code-group

```html [HTML]
<div class="jl-field">
  <label class="jl-field__label" for="invite">Invite code</label>
  <div class="jl-otp" data-mask="@@@-###">
    <div class="jl-otp__cells" aria-hidden="true">
      <span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell" data-after="-"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span>
    </div>
    <input id="invite" class="jl-otp__input" type="text" inputmode="text" autocapitalize="characters" spellcheck="false" autocomplete="one-time-code" pattern="[a-zA-Z]{3}[0-9]{3}" aria-describedby="invite-hint" />
  </div>
  <div class="jl-field__hint" id="invite-hint">3 letters, then 3 numbers.</div>
</div>
```

```vue [Vue]
<template>
  <Field label="Invite code" html-for="invite" hint="3 letters, then 3 numbers.">
    <OtpInput id="invite" v-model="code" mask="@@@-###" />
  </Field>
</template>
```

```tsx [React]
<Field label="Invite code" htmlFor="invite" hint="3 letters, then 3 numbers.">
  <OtpInput id="invite" mask="@@@-###" value={code} onChange={setCode} />
</Field>
```

:::

## PIN: length and conceal

Set `length` for a code that is not 6 digits. In HTML, add one cell per digit and set `--length` to
the same number.

Add `conceal` (HTML: `type="password"`) to show dots, for a PIN that people reuse. Leave it off for
one-time codes: they expire quickly, and seeing the digits helps people catch a typo. Set
`autocomplete="off"` on a PIN, so phones don't suggest a code from a text message.

<Preview src="/preview/otp-input/conceal.html" />

::: code-group

```html [HTML]
<div class="jl-field">
  <label class="jl-field__label" for="pin">PIN</label>
  <div class="jl-otp" style="--length: 4">
    <div class="jl-otp__cells" aria-hidden="true">
      <span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span><span class="jl-otp__cell"></span>
    </div>
    <input id="pin" class="jl-otp__input" type="password" inputmode="numeric" autocomplete="off" pattern="[0-9]{4}" />
  </div>
</div>
```

```vue [Vue]
<template>
  <Field label="PIN" html-for="pin"><OtpInput id="pin" v-model="pin" :length="4" conceal autocomplete="off" /></Field>
</template>
```

```tsx [React]
<Field label="PIN" htmlFor="pin">
  <OtpInput id="pin" length={4} conceal autoComplete="off" value={pin} onChange={setPin} />
</Field>
```

:::

## Paste and autofill

- Characters that don't fit are removed, so `123 456` and `123-456` both work.
- Pasting a whole code replaces what is in the field, wherever the caret is.
- Phones can suggest a code from a text message, because the input has
  `autocomplete="one-time-code"`.
- A submit button still helps: not everyone expects the form to continue by itself.

## Props

`OtpInput` accepts all standard `<input>` attributes. They go on the input, except `className` and
`style`, which go on the wrapper.

| Prop | Type | Default | Description |
|---|---|---|---|
| `length` | `number` | `6` | Number of digits. Ignored when `mask` is set |
| `mask` | `string` | — | What each cell accepts, such as `@@@-###` |
| `value` | `string` | — | Controlled value |
| `defaultValue` | `string` | `""` | Uncontrolled initial value |
| `onChange` | `(value: string) => void` | — | Called with the characters so far, without separators |
| `onComplete` | `(value: string) => void` | — | Called when the last cell is filled in |
| `conceal` | `boolean` | `false` | Shows dots instead of characters, for a PIN |
| `invalid` | `boolean` | `false` | Error state |

In Vue, use `v-model` for the value and `@complete` for the finished code.

## CSS classes (HTML)

| Class | Purpose |
|---|---|
| `.jl-otp` | Wrapper. Set `--length` when it is not 6, `data-mask` for a pattern, and `data-invalid="true"` for errors |
| `.jl-otp__cells` | Row of drawn cells. Add `aria-hidden="true"` |
| `.jl-otp__cell` | One per character. `data-after="-"` draws a separator after it |
| `.jl-otp__input` | The real input. Use `type="password"` to show dots |
