import {
  Text,
  View,
  StyleSheet,
  Image,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ScrollView } from "react-native-gesture-handler";

export default function CoffeeScreen() {
  const router = useRouter();
  return (
    <SafeAreaProvider>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Image
            source={require("../assets/images/Image-Onboarding.png")}
            style={{ width: 600, height: 800, marginBottom: 20 }}
          />
          <TouchableOpacity style={styles.button}>
            <Pressable onPress={() => router.push("/")}>
              <Text>Join here</Text>
            </Pressable>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#6F4E37",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
});


