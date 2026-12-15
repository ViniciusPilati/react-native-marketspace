/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{js,jsx,ts,tsx}"],
	presets: [require("nativewind/preset")],
	theme: {
		extend: {
			colors: {
				// Produto
				blue: {
					DEFAULT: "#364D9D",
					light: "#647AC7",
				},
				red: {
					light: "#EE7979",
				},
				// Base
				gray: {
					1: "#1A181B",
					2: "#3E3A40",
					3: "#5F5B62",
					4: "#9F9BA1",
					5: "#D9D8DA",
					6: "#EDECEE",
					7: "#F7F7F8",
				},
			},
		},
	},
	plugins: [],
};
