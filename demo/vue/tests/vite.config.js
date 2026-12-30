import vue from "@vitejs/plugin-vue";
import registry from "../../registry.vite.js";

export default { ...registry, plugins: [...registry.plugins, vue()] };
