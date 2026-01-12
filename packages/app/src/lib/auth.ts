import { Resource } from "sst";
import { createClient } from "@openauthjs/openauth/client";
import type { Cookies } from "@sveltejs/kit";

export const authClient = createClient({
	clientID: "mj",
	issuer: Resource.MyAuth.url,
});

export async function setTokens(access: string, refresh: string, cookies: Cookies) {
	cookies.set("access_token", access, {
		httpOnly: true,
		sameSite: "lax",
		path: "/",
		// maxAge: 34560000,
		// maxAge: 20,
		expires: new Date("2025-07-23 20:21:00")
	});
	cookies.set("refresh_token", refresh, {
		httpOnly: true,
		sameSite: "lax",
		path: "/",
		maxAge: 34560000,
	});
}
