# Sign in

A centered authentication screen — deliberately standalone, with no app shell. A single
[card](/components/card) holds the [fields](/components/field), a "remember me"
[checkbox](/components/checkbox), a full-width [button](/components/button), a
[divider](/components/divider), and an SSO option. Sign in with any email and password to
reach the second step, which asks for an emailed code with an [OTP input](/components/otp-input). Any
code works except `000000`, which shows the error. It's the smallest example, and the easiest
starting point for your own auth flow.

<Preview src="/examples/preview/sign-in.html" />

[Preview full screen](/examples/preview/sign-in.html){target="_blank" rel="noopener"}

## Use it

Download the page. Its stylesheets and scripts already point at the CDN, so it opens as is:

```bash
curl -O https://jlds.jaluwibowo.id/examples/download/sign-in.html
```

Or paste the markup into your own page and link the bundle. See [HTML](/guide/vanilla-html) for the
full workflow.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/css/all.css">
<script src="https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry/js/all.js" defer></script>
```

## Components used

[Card](/components/card) ·
[Field](/components/field) ·
[Input](/components/input) ·
[OTP Input](/components/otp-input) ·
[Checkbox](/components/checkbox) ·
[Button](/components/button) ·
[Link](/components/link) ·
[Divider](/components/divider)
