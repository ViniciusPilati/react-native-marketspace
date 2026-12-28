import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFormState } from "react-hook-form";
import { useAuth } from "@/contexts/auth-context";
import { getApiErrorMessage } from "@/services/get-api-error-message";
import { signInService } from "./services/sign-in.service";
import { signInSchema, type TSignInForm } from "./sign-in.model";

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
			setError("root", { message: getApiErrorMessage(error, "Não foi possível entrar. Tente novamente mais tarde.") });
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
