import "@/global.css";

import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "@/contexts/auth-context";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	return (
		<AuthProvider>
			<RootNavigator />
		</AuthProvider>
	);
}

function RootNavigator() {
	const { isLoggedIn, isLoading } = useAuth();

	useEffect(() => {
		if (!isLoading) SplashScreen.hide();
	}, [isLoading]);

	return (
		<Stack screenOptions={{ headerShown: false }}>
			<Stack.Protected guard={!isLoggedIn}>
				<Stack.Screen name="sign-in" />
				<Stack.Screen name="sign-up" />
			</Stack.Protected>

			<Stack.Protected guard={isLoggedIn}>
				<Stack.Screen name="index" />
			</Stack.Protected>
		</Stack>
	);
}
