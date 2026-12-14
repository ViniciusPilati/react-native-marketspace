import { deleteItemAsync, getItemAsync, setItemAsync } from "expo-secure-store";

const TOKEN_KEY = "auth.token";
const REFRESH_TOKEN_KEY = "auth.refresh-token";

export type TAuthTokens = { token: string; refreshToken: string };

export async function saveAuthTokens({ token, refreshToken }: TAuthTokens) {
	await setItemAsync(TOKEN_KEY, token);
	await setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
}

export async function getAuthTokens(): Promise<TAuthTokens | null> {
	const token = await getItemAsync(TOKEN_KEY);
	const refreshToken = await getItemAsync(REFRESH_TOKEN_KEY);

	if (!token || !refreshToken) return null;

	return { token, refreshToken };
}

export async function removeAuthTokens() {
	await deleteItemAsync(TOKEN_KEY);
	await deleteItemAsync(REFRESH_TOKEN_KEY);
}
