import { getDefaultConfig } from "expo/metro-config";
import { withNativeWind } from "nativewind/metro";

const config = getDefaultConfig(__dirname);

const { transformer, resolver } = config;

// Transforma arquivos .svg em componentes React (react-native-svg-transformer)
config.transformer = {
	...transformer,
	babelTransformerPath: require.resolve("react-native-svg-transformer/expo"),
};

// .svg deixa de ser asset estático e passa a ser tratado como código-fonte
config.resolver = {
	...resolver,
	assetExts: resolver.assetExts.filter((ext) => ext !== "svg"),
	sourceExts: [...resolver.sourceExts, "svg"],
};

export default withNativeWind(config, { input: "./src/global.css" });
