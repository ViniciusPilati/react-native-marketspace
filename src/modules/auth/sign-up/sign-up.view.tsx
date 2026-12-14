import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SignUpViewModel } from "./sign-up.view-model";

export const SignUpView = () => {
	const { methods } = SignUpViewModel();

	return (
		<SafeAreaView style={{ flex: 1 }}>
			<Text>Sign Up</Text>
		</SafeAreaView>
	);
};
