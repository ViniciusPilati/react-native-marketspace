import { Text, View } from "react-native"
import { SignUpViewModel } from "./sign-up.view-model"

export const SignUpView = () => {
    const { methods } = SignUpViewModel()

    return (
        <View>
            <Text>Sign Up</Text>
        </View>
    )
}
