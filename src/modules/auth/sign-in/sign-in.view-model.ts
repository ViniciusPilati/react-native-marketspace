import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useForm, useFormState } from "react-hook-form";
import { useAuth } from "@/contexts/auth-context";
import { signInService } from "./services/sign-in.service";
import { signInSchema, type TSignInForm } from "./sign-in.model";

function getSignInErrorMessage(error: unknown) {
	if (isAxiosError(error)) {
		if (!error.response) return "Não foi possível conectar ao servidor";
		if (error.response.status === 404) return "E-mail e/ou senha incorreta.";
	}

	return "Não foi possível entrar. Tente novamente mais tarde.";
}

export const useSignInViewModel = () => {
	const { control, handleSubmit, setError, setFocus } = useForm<TSignInForm>({
		resolver: zodResolver(signInSchema),
		defaultValues: { email: "", password: "" },
	});

	const { errors, isSubmitting } = useFormState({ control });

	const { signIn } = useAuth();

	async function onSubmit(form: TSignInForm) {
		try {
			const tokens = await signInService(form);
			await signIn(tokens);
		} catch (error) {
			setError("root", { message: getSignInErrorMessage(error) });
		}
	}

	return {
		control,
		isSubmitting,
		submitError: errors.root?.message,
		handleSignIn: () => handleSubmit(onSubmit)(),
		focusPassword: () => setFocus("password"),
	};
};
