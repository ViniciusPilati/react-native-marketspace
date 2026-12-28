import { api } from "@/services/api";
import type { TAvatar } from "../sign-up.model";

export type TSignUpRequest = {
	avatar: TAvatar;
	name: string;
	email: string;
	tel: string;
	password: string;
};

const UPLOAD_TIMEOUT = 60_000;

export async function signUpService({ avatar, name, email, tel, password }: TSignUpRequest): Promise<void> {
	const formData = new FormData();

	// No React Native, um arquivo é enviado como { uri, name, type }. A tipagem do DOM só conhece Blob.
	formData.append("avatar", avatar as unknown as Blob);
	formData.append("name", name);
	formData.append("email", email);
	formData.append("tel", `+55${tel}`);
	formData.append("password", password);

	await api.post("/users", formData, { timeout: UPLOAD_TIMEOUT });
}
