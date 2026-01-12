import { handle } from "hono/aws-lambda";
import { issuer } from "@openauthjs/openauth";
import { CodeUI } from "@openauthjs/openauth/ui/code";
import { CodeProvider } from "@openauthjs/openauth/provider/code";
import { subjects } from "./subjects";
import { sendEmail } from "./email";

async function getUser(email: string) {
	console.log("retrieving email")
	// Get user from database and return user ID
	return "123fromdb";
}

const app = issuer({
	subjects,
	allow: async () => true,
	providers: {
		code: CodeProvider(
			CodeUI({
				sendCode: async ({ email }, code) => {
					await sendEmail(email!, code)
					//call email api
				}
			}),
		)
	},
	success: async (ctx, value) => {
		return ctx.subject("user", {
			id: await getUser(value.claims.email!)
		})
		// throw new Error("Invalid provider")
	}
});

export const handler = handle(app);
