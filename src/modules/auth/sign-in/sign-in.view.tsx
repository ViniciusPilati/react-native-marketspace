import { Text, View } from "react-native"
import { SignInViewModel } from "./sign-in.view-model"

export const SignInView = () => {
    const { methods } = SignInViewModel()

    return (
        <View>
            <Text>Sign In</Text>
        </View>
    )
}