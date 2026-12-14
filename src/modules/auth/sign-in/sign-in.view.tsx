import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSignInViewModel } from "./sign-in.view-model";

export const SignInView = () => {
	const { methods } = useSignInViewModel();

	return (
		<SafeAreaView style={{ flex: 1 }}>
			<Text>Sign In</Text>
		</SafeAreaView>
	);
};
