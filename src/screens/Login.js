// Login.js
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const glass =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const eventbg =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function Login() {
  const [name, setName] = useState("");
  const navigation = useNavigation();

  const handleNext = () => {
    if (name.trim()) {
      navigation.navigate("Avatrs"); // adjust to your route
    }
  };

  return (
    <ImageBackground source={{ uri: eventbg }} style={styles.background}>
      <Image source={{ uri: logo1 }} style={styles.logoLeft} />

      <View style={styles.centerWrapper}>
        <View style={styles.card}>
          <View style={styles.cardInner}>
            <Image source={{ uri: glass }} style={styles.glassIcon} />

            <Text style={styles.subText}>Help us know you</Text>

            {/* Input field */}
            <Text style={styles.label}>Your Name</Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="John Doe"
                placeholderTextColor="#ccc"
                style={styles.input}
              />
            </View>

            {/* Next button with gradient border */}
            <LinearGradient
              colors={["#ff3cbb", "#a944ff"]}
              start={[0, 0]}
              end={[1, 0]}
              style={styles.gradientButtonBorder}
            >
              <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>Next </Text>
              </TouchableOpacity>
            </LinearGradient>

            {/* Back arrow */}
            <TouchableOpacity
              style={styles.backArrow}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backText}>←</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  logoLeft: {
    position: "absolute",
    top: 30,
    left: 20,
    width: 80,
    height: 80,
    resizeMode: "contain",
    zIndex: 2,
  },
  centerWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  card: { width: "100%", maxWidth: 350, borderRadius: 24, overflow: "hidden" },
  cardInner: {
    backgroundColor: "rgba(255,255,255,0.1)", // glass effect
    borderColor: "rgba(255,255,255,0.25)",
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
  },
  glassIcon: { width: 50, height: 50, resizeMode: "contain", marginBottom: 10 },
  subText: { color: "#fff", fontSize: 16, marginBottom: 30, fontWeight: "300" },
  label: { color: "#fff", fontSize: 16, fontWeight: "500", textAlign: "center", marginBottom: 10 },
  inputWrapper: { width: "100%", alignItems: "center", marginBottom: 20 },
  gradientUnderline: { height: 2, width: 200, borderRadius: 1, position: "absolute", bottom: 0 },
  input: { width: "100%", textAlign: "center", color: "#fff", fontSize: 16, paddingVertical: 8 },
  gradientButtonBorder: { borderRadius: 15, padding: 2, width: "40%", marginBottom: 10 }, // smaller & less curvy
  button: { backgroundColor: "#000", borderRadius: 12, paddingVertical: 10, alignItems: "center" }, // less curvy
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  backArrow: { marginTop: 20 },
  backText: { fontSize: 24, fontWeight: "bold", color: "rgba(255,255,255,0.8)" },
});
