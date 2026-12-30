import { fileURLToPath } from "node:url";

/* Vite settings for tests.html: use the components straight from registry/. There a
 * stylesheet sits in registry/css and a sibling component has a folder per framework;
 * `jlds add` flattens both. */
export default {
  resolve: { dedupe: ["react", "react-dom", "vue"] },
  server: { fs: { allow: ["../.."] } },
  build: { target: "esnext", rollupOptions: { input: "tests.html" } },
  plugins: [
    {
      name: "jlds-registry",
      enforce: "pre",
      resolveId(id, importer = "") {
        const [, framework] = importer.replaceAll("\\", "/").match(/\/registry\/components\/[^/]+\/(react|vue)\//) ?? [];
        if (!framework) return;
        const css = id.match(/^\.\/([\w-]+\.css.*)/);
        const sibling = id.match(/^\.\.\/([\w-]+)$/);
        const path = css ? `css/${css[1]}` : sibling && `components/${sibling[1]}/${framework}/index.ts`;
        if (path) return fileURLToPath(new URL("../registry/", import.meta.url)).replaceAll("\\", "/") + path;
      },
    },
  ],
};
