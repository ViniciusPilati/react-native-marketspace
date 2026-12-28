import { z } from "zod";

const avatarSchema = z.object({ uri: z.string(), name: z.string(), type: z.string() }, "Escolha uma foto de perfil.");

export const signUpSchema = z
	.object({
		avatar: avatarSchema,
		name: z.string().trim().min(1, "Informe seu nome."),
		email: z.string().trim().pipe(z.email("Informe um e-mail válido.")),
		tel: z
			.string()
			.transform((value) => value.replace(/\D/g, ""))
			.pipe(z.string().regex(/^\d{10,11}$/, "Informe o telefone com DDD.")),
		password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
		passwordConfirmation: z.string().min(1, "Confirme sua senha."),
	})
	.refine((form) => form.password === form.passwordConfirmation, {
		path: ["passwordConfirmation"],
		message: "As senhas não são iguais.",
	});

export type TAvatar = z.infer<typeof avatarSchema>;
export type TSignUpForm = z.infer<typeof signUpSchema>;
