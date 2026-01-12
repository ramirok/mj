/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
	app(input) {
		return {
			name: "mj",
			removal: input?.stage === "production" ? "retain" : "remove",
			protect: ["production"].includes(input?.stage),
			home: "aws",
		};
	},
	async run() {
		await import("./infra/router");
		await import("./infra/app");
		await import("./infra/email");
		await import("./infra/auth")

	},
});
