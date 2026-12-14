import { createContext, type PropsWithChildren, use, useEffect, useState } from "react";

import { getAuthTokens, removeAuthTokens, saveAuthTokens, type TAuthTokens } from "@/storage/auth-storage";

interface IAuthContext {
	signIn: (tokens: TAuthTokens) => Promise<void>;
	signOut: () => Promise<void>;
	isLoggedIn: boolean;
	isLoading: boolean;
}

const AuthContext = createContext<IAuthContext | null>(null);

export function useAuth() {
	const value = use(AuthContext);
	if (!value) throw new Error("useAuth must be wrapped in a <AuthProvider />");

	return value;
}

export function AuthProvider({ children }: PropsWithChildren) {
	const [tokens, setTokens] = useState<TAuthTokens | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		getAuthTokens()
			.then(setTokens)
			.catch(() => setTokens(null))
			.finally(() => setIsLoading(false));
	}, []);

	async function signIn(newTokens: TAuthTokens) {
		await saveAuthTokens(newTokens);
		setTokens(newTokens);
	}

	async function signOut() {
		await removeAuthTokens();
		setTokens(null);
	}

	const isLoggedIn = !!tokens?.token;

	return <AuthContext value={{ signIn, signOut, isLoading, isLoggedIn }}>{children}</AuthContext>;
}
