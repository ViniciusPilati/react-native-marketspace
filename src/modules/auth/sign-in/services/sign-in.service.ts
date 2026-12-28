import { api } from "@/services/api";
import type { TAuthTokens } from "@/storage/auth-storage";

export type TSignInRequest = {
	email: string;
	password: string;
};

type TSignInResponse = {
	token: string;
	refresh_token: string;
};

export async function signInService({ email, password }: TSignInRequest): Promise<TAuthTokens> {
	const { data } = await api.post<TSignInResponse>("/sessions", { email, password });

	return { token: data.token, refreshToken: data.refresh_token };
}
