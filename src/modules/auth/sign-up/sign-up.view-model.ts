import { zodResolver } from "@hookform/resolvers/zod";
import { type ImagePickerAsset, launchImageLibraryAsync } from "expo-image-picker";
import { useForm, useFormState, useWatch } from "react-hook-form";
import { useAuth } from "@/contexts/auth-context";
import { getApiErrorMessage } from "@/services/get-api-error-message";
import { signInService } from "../sign-in/services/sign-in.service";
import { signUpService } from "./services/sign-up.service";
import { signUpSchema, type TAvatar, type TSignUpForm } from "./sign-up.model";

function assetToAvatar({ uri, fileName, mimeType }: ImagePickerAsset): TAvatar {
	return { uri, name: fileName ?? "avatar.jpg", type: mimeType ?? "image/jpeg" };
}

export const useSignUpViewModel = () => {
	const { control, handleSubmit, setError, setFocus, setValue } = useForm<TSignUpForm>({
		resolver: zodResolver(signUpSchema),
		defaultValues: { name: "", email: "", tel: "", password: "", passwordConfirmation: "" },
	});

	const { errors, isSubmitting } = useFormState({ control });
	const avatar = useWatch({ control, name: "avatar" });

	const { signIn } = useAuth();

	async function pickAvatar() {
		try {
			const result = await launchImageLibraryAsync({
				mediaTypes: ["images"],
				allowsEditing: true,
				aspect: [1, 1],
				quality: 0.7,
			});

			if (result.canceled) return;

			setValue("avatar", assetToAvatar(result.assets[0]), { shouldValidate: true });
		} catch {
			setError("avatar", { message: "Não foi possível abrir a foto. Tente outra." });
		}
	}

	async function onSubmit({ avatar, name, email, tel, password }: TSignUpForm) {
		try {
			await signUpService({ avatar, name, email, tel, password });
		} catch (error) {
			return setError("root", {
				message: getApiErrorMessage(error, "Não foi possível criar a conta. Tente novamente mais tarde."),
			});
		}

		// Conta criada: já faz o login, para a pessoa não precisar digitar tudo de novo.
		// Fica em um try separado porque, se falhar aqui, a conta já existe e a mensagem precisa ser outra.
		try {
			const tokens = await signInService({ email, password });
			await signIn(tokens);
		} catch {
			setError("root", { message: "Conta criada, mas não foi possível entrar. Vá para o login." });
		}
	}

	return {
		control,
		isSubmitting,
		avatarUri: avatar?.uri,
		avatarError: errors.avatar?.message,
		submitError: errors.root?.message,
		pickAvatar,
		handleSignUp: () => handleSubmit(onSubmit)(),
		focusField: (field: "email" | "tel" | "password" | "passwordConfirmation") => setFocus(field),
	};
};
