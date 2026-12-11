import { useSignInModel } from "./sign-in.model"

export const SignInViewModel = () => {
    const methods = useSignInModel()

    return {
        methods
    }
}