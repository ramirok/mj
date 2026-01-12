import { email } from "./email";

export const auth = new sst.aws.Auth("MyAuth", {
	issuer: { handler: "packages/auth/index.handler", link: [email] }
});
