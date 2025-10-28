// Otp.js
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const glass =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const eventbg =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function Otp() {
  const [otp, setOtp] = useState("");
  const navigation = useNavigation();

  const handleNext = () => {
    if (otp.trim()) {
      navigation.navigate("NextPage"); // replace with actual screen name
    }
  };

  return (
    <ImageBackground
      source={{ uri: eventbg }}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Nyte Logo */}
      <Image source={{ uri: logo1 }} style={styles.logo} />

      {/* Card */}
      <View style={styles.card}>
        {/* Glass icon */}
        <Image source={{ uri: glass }} style={styles.glassIcon} />

        {/* Title */}
        <Text style={styles.title}>Confirm your OTP</Text>

        {/* OTP Input */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Enter OTP"
            placeholderTextColor="#aaa"
            value={otp}
            onChangeText={setOtp}
            keyboardType="numeric"
          />
          <LinearGradient
            colors={["#ec4899", "#9333ea"]}
            style={styles.underline}
          />
        </View>

        {/* Next Button */}
        <LinearGradient
          colors={["#ec4899", "#9333ea"]}
          style={styles.nextWrapper}
        >
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextText}>Next →</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Back Arrow */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    position: "absolute",
    top: 40,
    left: 20,
    width: 60,
    height: 60,
    resizeMode: "contain",
    zIndex: 20,
  },
  card: {
    width: width * 0.85,
    borderRadius: 20,
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    shadowColor: "#ec4899",
    shadowOpacity: 0.4,
    shadowRadius: 20,
  },
  glassIcon: {
    width: 50,
    height: 50,
    marginBottom: 10,
    resizeMode: "contain",
  },
  title: {
    fontSize: 18,
    color: "white",
    marginBottom: 30,
    textAlign: "center",
  },
  inputWrapper: {
    width: "100%",
    alignItems: "center",
    marginBottom: 40,
  },
  input: {
    width: "100%",
    textAlign: "center",
    fontSize: 16,
    color: "white",
    paddingVertical: 8,
  },
  underline: {
    height: 2,
    width: "80%",
    borderRadius: 4,
  },
  nextWrapper: {
    padding: 2,
    borderRadius: 30,
    marginBottom: 20,
    width: "70%",
  },
  nextBtn: {
    backgroundColor: "black",
    borderRadius: 30,
    paddingVertical: 12,
  },
  nextText: {
    color: "white",
    fontWeight: "600",
    textAlign: "center",
  },
  backBtn: {
    marginTop: 8,
  },
  backText: {
    fontSize: 24,
    fontWeight: "bold",
    backgroundColor: "transparent",
    color: "#ec4899",
  },
});
