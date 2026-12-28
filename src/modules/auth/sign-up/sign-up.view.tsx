import { Image } from "expo-image";
import { Link } from "expo-router";
import { PencilLine, UserRound } from "lucide-react-native";
import { Controller } from "react-hook-form";
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MarketspaceLogo from "@/assets/app-logo.svg";
import { Input } from "@/components/input";
import { useSignUpViewModel } from "./sign-up.view-model";

export const SignUpView = () => {
	const { control, isSubmitting, avatarUri, avatarError, submitError, pickAvatar, handleSignUp, focusField } =
		useSignUpViewModel();
	const insets = useSafeAreaInsets();

	return (
		<KeyboardAvoidingView className="flex-1 bg-gray-6" behavior="padding">
			<ScrollView
				keyboardShouldPersistTaps="handled"
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }}
			>
				<View className="items-center px-12">
					<MarketspaceLogo width={60} height={40} />
					<Text className="mt-3 text-xl font-bold text-gray-1">Boas vindas!</Text>
					<Text className="mt-2 text-center text-sm text-gray-2">
						Crie sua conta e use o espaço para comprar itens variados e vender seus produtos
					</Text>

					<Pressable
						className="mt-8 active:opacity-80"
						accessibilityRole="button"
						accessibilityLabel={avatarUri ? "Trocar foto de perfil" : "Escolher foto de perfil"}
						disabled={isSubmitting}
						onPress={pickAvatar}
					>
						<View className="h-24 w-24 items-center justify-center overflow-hidden rounded-full border-[3px] border-blue-light bg-gray-5">
							{avatarUri ? (
								<Image source={{ uri: avatarUri }} style={{ width: "100%", height: "100%" }} contentFit="cover" />
							) : (
								<UserRound size={48} color="#9F9BA1" />
							)}
						</View>
						<View className="absolute -right-2 bottom-0 h-10 w-10 items-center justify-center rounded-full bg-blue-light">
							<PencilLine size={16} color="#F7F7F8" />
						</View>
					</Pressable>
					{avatarError && <Text className="mt-2 text-sm text-red-light">{avatarError}</Text>}

					<View className="mt-4 w-full gap-4">
						<Controller
							control={control}
							name="name"
							render={({ field, fieldState }) => (
								<Input
									placeholder="Nome"
									autoCapitalize="words"
									autoComplete="name"
									textContentType="name"
									returnKeyType="next"
									value={field.value}
									onChangeText={field.onChange}
									onBlur={field.onBlur}
									ref={field.ref}
									errorMessage={fieldState.error?.message}
									onSubmitEditing={() => focusField("email")}
									submitBehavior="submit"
								/>
							)}
						/>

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
									onSubmitEditing={() => focusField("tel")}
									submitBehavior="submit"
								/>
							)}
						/>

						<Controller
							control={control}
							name="tel"
							render={({ field, fieldState }) => (
								<Input
									placeholder="Telefone"
									keyboardType="phone-pad"
									autoComplete="tel-national"
									textContentType="telephoneNumber"
									returnKeyType="next"
									value={field.value}
									onChangeText={field.onChange}
									onBlur={field.onBlur}
									ref={field.ref}
									errorMessage={fieldState.error?.message}
									onSubmitEditing={() => focusField("password")}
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
									autoComplete="new-password"
									textContentType="newPassword"
									returnKeyType="next"
									value={field.value}
									onChangeText={field.onChange}
									onBlur={field.onBlur}
									ref={field.ref}
									errorMessage={fieldState.error?.message}
									onSubmitEditing={() => focusField("passwordConfirmation")}
									submitBehavior="submit"
								/>
							)}
						/>

						<Controller
							control={control}
							name="passwordConfirmation"
							render={({ field, fieldState }) => (
								<Input
									placeholder="Confirmar senha"
									secureTextEntry
									autoCapitalize="none"
									autoComplete="new-password"
									textContentType="newPassword"
									returnKeyType="done"
									value={field.value}
									onChangeText={field.onChange}
									onBlur={field.onBlur}
									ref={field.ref}
									errorMessage={fieldState.error?.message}
									onSubmitEditing={handleSignUp}
								/>
							)}
						/>

						{submitError && (
							<Text className="w-full text-sm text-red-light" accessibilityRole="alert">
								{submitError}
							</Text>
						)}

						<Pressable
							className="mt-2 w-full items-center rounded-md bg-gray-1 py-3 active:opacity-80 disabled:opacity-50"
							accessibilityRole="button"
							disabled={isSubmitting}
							onPress={handleSignUp}
						>
							<Text className="text-base font-bold text-gray-7">{isSubmitting ? "Criando..." : "Criar"}</Text>
						</Pressable>
					</View>

					<Text className="mt-12 text-sm text-gray-2">Já tem uma conta?</Text>
					<Link href="/sign-in" dismissTo asChild>
						<Pressable
							className="mt-4 w-full items-center rounded-md bg-gray-5 py-3 active:opacity-80"
							accessibilityRole="button"
						>
							<Text className="text-base font-bold text-gray-2">Ir para o login</Text>
						</Pressable>
					</Link>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
};
