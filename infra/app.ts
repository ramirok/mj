import { router } from "./router";
import { databaseUrl } from "./secrets";
import { auth } from "./auth"

export const app = new sst.aws.SvelteKit("MyApp", {
	path: "packages/app",
	router: {
		instance: router,
	},
	dev: {
		command: "npm run dev -- --host"
	},
	link: [databaseUrl, auth]
});
