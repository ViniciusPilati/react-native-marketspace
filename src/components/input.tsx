import { Eye, EyeOff } from "lucide-react-native";
import { type ComponentProps, useState } from "react";
import { Pressable, TextInput, View } from "react-native";

type InputProps = ComponentProps<typeof TextInput>;

export const Input = ({ secureTextEntry, ...rest }: InputProps) => {
	const [isPasswordVisible, setIsPasswordVisible] = useState(false);

	return (
		<View className="w-full flex-row items-center rounded-md bg-gray-7 px-4">
			<TextInput
				className="flex-1 py-3 text-base text-gray-2"
				placeholderTextColor="#9F9BA1"
				secureTextEntry={secureTextEntry && !isPasswordVisible}
				{...rest}
			/>

			{secureTextEntry && (
				<Pressable
					onPress={() => setIsPasswordVisible((visible) => !visible)}
					hitSlop={12}
					accessibilityRole="button"
					accessibilityLabel={isPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
				>
					{isPasswordVisible ? <EyeOff size={20} color="#5F5B62" /> : <Eye size={20} color="#5F5B62" />}
				</Pressable>
			)}
		</View>
	);
};
