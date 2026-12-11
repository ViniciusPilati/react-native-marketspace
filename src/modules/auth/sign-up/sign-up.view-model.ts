import { useSignUpModel } from "./sign-up.model"

export const SignUpViewModel = () => {
    const methods = useSignUpModel()

    return {
        methods
    }
}
