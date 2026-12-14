import { useSignInModel } from "./sign-in.model";

export const useSignInViewModel = () => {
	const methods = useSignInModel();

	return {
		methods,
	};
};
