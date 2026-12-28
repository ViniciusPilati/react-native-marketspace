import { isAxiosError } from "axios";

export function getApiErrorMessage(error: unknown, defaultMessage: string) {
	if (!isAxiosError<{ message?: string }>(error)) return defaultMessage;
	if (!error.response) return "Não foi possível conectar ao servidor";

	// Em erros 5xx a API responde "Internal server error", que não ajuda quem usa o app.
	const { status, data } = error.response;
	if (status < 500 && data?.message) return data.message;

	return defaultMessage;
}
