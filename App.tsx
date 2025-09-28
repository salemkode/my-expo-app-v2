import { StatusBar } from "expo-status-bar";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import "./global.css";
import { Text, View } from "react-native";

export default function App() {
	const style = useAnimatedStyle(() => {
		return {};
	});
	return (
		<>
			<View className="flex-1 items-center justify-center bg-amber-200 border m-3">
				<StatusBar style="auto" />
				<Animated.View className="bg-red-500 p-4">
					{/* Reanimated view do not support tailwind css */}
					<Text className="text-blue-500 text-center">Hello</Text>
				</Animated.View>
				<Animated.View className="bg-red-500 p-4" style={style}>
					{/* Reanimated view do not support tailwind css */}
					<Text className="text-blue-500 text-center">Hello</Text>
				</Animated.View>
				<Animated.View className="bg-red-500 p-4" style={[]}>
					{/* Reanimated view do not support tailwind css */}
					<Text className="text-blue-500 text-center">Hello</Text>
				</Animated.View>
			</View>
		</>
	);
}
