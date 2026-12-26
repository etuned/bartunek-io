import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "bartnek-io",
		compatibilityDate: "2026-10-18",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "@tanstack/react-start/server-entry",
		observability: {
			enabled: true,
		},
		env: {
			NODE_VERSION: bindings.text("26.15.1"),
		},
	},
});
