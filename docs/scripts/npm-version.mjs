// Latest published version, resolved at build time. Empty if npm is unreachable.
async function getNpmVersion() {
  try {
    const res = await fetch("https://registry.npmjs.org/@jarooda/jlds/latest");
    if (!res.ok) return "";
    return (await res.json()).version ?? "";
  } catch {
    return "";
  }
}

export const npmVersion = await getNpmVersion();

// The docs write CDN links as `jlds@%VERSION%/…` so snippets always pin the current
// release. `latest` is jsDelivr's alias for the newest tag, used when npm is unreachable.
export const pinVersion = (text) =>
  text.replaceAll("%VERSION%", npmVersion ? `v${npmVersion}` : "latest");
