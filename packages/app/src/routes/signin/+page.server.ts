import { redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { authClient, setTokens } from "$lib/auth";
import { subjects } from "../../../../auth/subjects";
export const actions = {
	logout: async ({ cookies }) => {
		cookies.delete('access_token', { path: '/' });
		cookies.delete('refresh_token', { path: '/' });
		return redirect(303, '/');
	},
	login: async ({ cookies, url }) => {
		const accessToken = cookies.get('access_token');
		const refreshToken = cookies.get('refresh_token');
		if (accessToken) {
			const verified = await authClient.verify(subjects, accessToken, {
				refresh: refreshToken,
			});
			if (!verified.err && verified.tokens) {
				await setTokens(verified.tokens.access, verified.tokens.refresh, cookies);
				return redirect(303, "/")
			}
		}
		const { url: authUrl } = await authClient.authorize(`${url.origin}/api/callback`, 'code');
		return redirect(303, authUrl);
	}
} satisfies Actions
