import { Link } from "expo-router";
import { Controller } from "react-hook-form";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MarketspaceLogo from "@/assets/app-logo.svg";
import { Input } from "@/components/input";
import { useSignInViewModel } from "./sign-in.view-model";

export const SignInView = () => {
	const { control, isSubmitting, submitError, handleSignIn, focusPassword } = useSignInViewModel();
	const insets = useSafeAreaInsets();

	return (
		<View className="flex-1 bg-gray-7">
			<View className="min-h-[70%] items-center rounded-b-3xl bg-gray-6 pb-16" style={{ paddingTop: insets.top + 80 }}>
				<MarketspaceLogo width={96} height={64} />
				<View className="mt-6 items-center gap-2">
					<Text className="text-gray-1 font-bold text-4xl">Marketspace</Text>
					<Text className="text-gray-3 font-light text-sm">Seu espaço de compra e venda</Text>
				</View>

				<View className="mt-20 w-full items-center gap-4 px-12">
					<Text className="text-gray-2 font-regular text-sm">Acesse sua conta</Text>

					<Controller
						control={control}
						name="email"
						render={({ field, fieldState }) => (
							<Input
								placeholder="E-mail"
								keyboardType="email-address"
								autoCapitalize="none"
								autoComplete="email"
								textContentType="emailAddress"
								returnKeyType="next"
								value={field.value}
								onChangeText={field.onChange}
								onBlur={field.onBlur}
								ref={field.ref}
								errorMessage={fieldState.error?.message}
								onSubmitEditing={focusPassword}
								submitBehavior="submit"
							/>
						)}
					/>

					<Controller
						control={control}
						name="password"
						render={({ field, fieldState }) => (
							<Input
								placeholder="Senha"
								secureTextEntry
								autoCapitalize="none"
								autoComplete="password"
								textContentType="password"
								returnKeyType="done"
								value={field.value}
								onChangeText={field.onChange}
								onBlur={field.onBlur}
								ref={field.ref}
								errorMessage={fieldState.error?.message}
								onSubmitEditing={handleSignIn}
							/>
						)}
					/>

					{submitError && (
						<Text className="w-full text-sm text-red-light" accessibilityRole="alert">
							{submitError}
						</Text>
					)}

					<Pressable
						className="mt-4 w-full items-center rounded-md bg-blue-light py-3 active:opacity-80 disabled:opacity-50"
						accessibilityRole="button"
						disabled={isSubmitting}
						onPress={handleSignIn}
					>
						<Text className="text-base font-bold text-gray-7">{isSubmitting ? "Entrando..." : "Entrar"}</Text>
					</Pressable>
				</View>
			</View>

			<View className="flex-1 items-center justify-center gap-4 px-12" style={{ paddingBottom: insets.bottom }}>
				<Text className="text-sm text-gray-2">Ainda não tem acesso?</Text>

				<Link href="/sign-up" asChild>
					<Pressable
						className="w-full items-center rounded-md bg-gray-5 py-3 active:opacity-80"
						accessibilityRole="button"
					>
						<Text className="text-base font-bold text-gray-2">Criar uma conta</Text>
					</Pressable>
				</Link>
			</View>
		</View>
	);
};
