// Phone.js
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

export default function Phone() {
  const [phone, setPhone] = useState("");
  const navigation = useNavigation();

  const handleNext = () => {
    if (phone.trim()) {
      navigation.navigate("Otp"); // <-- make sure you have Otp screen in stack
    }
  };

  return (
    <ImageBackground source={{ uri: eventbg }} style={styles.bg}>
      {/* Logo top-left */}
      <Image source={{ uri: logo1 }} style={styles.logo} />

      {/* Placeholder for right nav */}
      <View style={styles.rightNav}>
        <Text style={{ color: "white" }}>☰</Text>
      </View>

      {/* Glass Card */}
      <View style={styles.card}>
        {/* Glass image */}
        <Image source={{ uri: glass }} style={styles.glass} />

        {/* Title */}
        <Text style={styles.title}>Your Phone</Text>

        {/* Phone Input */}
        <View style={styles.inputWrapper}>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Phone Number"
            placeholderTextColor="#ccc"
            keyboardType="phone-pad"
            style={styles.input}
          />
          <LinearGradient
            colors={["#ec4899", "#9333ea"]}
            style={styles.underline}
          />
        </View>

        {/* Next Button */}
        <LinearGradient colors={["#ec4899", "#9333ea"]} style={styles.btnWrap}>
          <TouchableOpacity style={styles.btn} onPress={handleNext}>
            <Text style={styles.btnText}>Next →</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Back Arrow */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, justifyContent: "center", alignItems: "center" },
  logo: {
    position: "absolute",
    top: 40,
    left: 20,
    width: 70,
    height: 70,
    resizeMode: "contain",
  },
  rightNav: {
    position: "absolute",
    top: 50,
    right: 25,
  },
  card: {
    width: "85%",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    backdropFilter: "blur(10px)",
  },
  glass: { width: 50, height: 50, resizeMode: "contain", marginBottom: 10 },
  title: {
    color: "white",
    fontSize: 18,
    marginBottom: 25,
    fontWeight: "300",
  },
  inputWrapper: {
    width: "100%",
    marginBottom: 30,
    alignItems: "center",
  },
  input: {
    width: "100%",
    textAlign: "center",
    color: "white",
    fontSize: 16,
    paddingVertical: 6,
  },
  underline: {
    width: "80%",
    height: 2,
    borderRadius: 2,
    marginTop: 4,
  },
  btnWrap: {
    padding: 2,
    borderRadius: 50,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "black",
    borderRadius: 50,
    paddingVertical: 10,
    paddingHorizontal: 40,
    alignItems: "center",
  },
  btnText: { color: "white", fontWeight: "600", fontSize: 16 },
  backArrow: {
    fontSize: 26,
    backgroundColor: "transparent",
    color: "white",
  },
});
