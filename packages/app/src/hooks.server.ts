import { authClient, setTokens } from "$lib/auth";
import type { Handle } from "@sveltejs/kit";
import { subjects } from "../../auth/subjects"

export const handle: Handle = async ({ event, resolve }) => {
	const accessToken = event.cookies.get('access_token');
	const refreshToken = event.cookies.get('refresh_token');
	console.log("ACESS_TOKEN:::", accessToken)
	console.log("REFRESH_TOKEN:::", refreshToken)
	if (!accessToken) {
		event.locals.user = null;
		return resolve(event);
	}
	const verified = await authClient.verify(subjects, accessToken, {
		refresh: refreshToken,
	});
	console.log("VERIFIED:::", verified)
	if (verified.err) {
		event.locals.user = null;
		event.cookies.delete('access_token', { path: '/' });
		event.cookies.delete('refresh_token', { path: '/' });
		return resolve(event);
	}
	if (verified.tokens) {
		await setTokens(verified.tokens.access, verified.tokens.refresh, event.cookies);
	}
	event.locals.user = verified.subject;
	return resolve(event);
}
