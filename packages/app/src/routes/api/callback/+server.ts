
import { authClient, setTokens } from "$lib/auth";
import { json, redirect, type RequestHandler } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ url, cookies }) => {
	const code = url.searchParams.get("code")
	const exchanged = await authClient.exchange(code!, `${url.origin}/api/callback`)
	if (exchanged.err) {
		return json(exchanged.err, { status: 400 })

	}
	await setTokens(exchanged.tokens.access, exchanged.tokens.refresh, cookies)
	return redirect(302, `${url.origin}/`)
};
