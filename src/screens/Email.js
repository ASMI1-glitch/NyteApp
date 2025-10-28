// Email.js
import { useNavigation } from "@react-navigation/native";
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

export default function Email() {
  const [email, setEmail] = useState("");
  const navigation = useNavigation();

  const handleNext = () => {
    if (email.trim()) {
      navigation.navigate("Phone"); // make sure you have Phone screen in your navigator
    }
  };

  return (
    <ImageBackground source={{ uri: eventbg }} style={styles.bg}>
      {/* Logo Top-left */}
      <Image source={{ uri: logo1 }} style={styles.logo} />

      {/* Top-right placeholder (LogoHeader equivalent) */}
      <View style={styles.topRight}>
        {/* If you have a LogoHeader RN component, render it here */}
        <Text style={{ color: "white" }}>LogoHeader</Text>
      </View>

      {/* Card container */}
      <View style={styles.card}>
        {/* Glass image */}
        <Image source={{ uri: glass }} style={styles.glass} />

        {/* Title */}
        <Text style={styles.title}>Email Verification</Text>

        {/* Email Field */}
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Your Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="example@mail.com"
            placeholderTextColor="#ddd"
            style={styles.input}
            keyboardType="email-address"
          />
          <View style={styles.underline} />
        </View>

        {/* Next Button */}
        <TouchableOpacity style={styles.nextBtnWrapper} onPress={handleNext}>
          <View style={styles.nextBtn}>
            <Text style={styles.nextText}>Next →</Text>
          </View>
        </TouchableOpacity>

        {/* Back arrow */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    position: "absolute",
    top: 30,
    left: 20,
    width: 60,
    height: 60,
    resizeMode: "contain",
  },
  topRight: {
    position: "absolute",
    top: 30,
    right: 20,
  },
  card: {
    width: "85%",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  glass: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    marginBottom: 10,
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "400",
    marginBottom: 20,
  },
  inputWrapper: {
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
  },
  label: {
    color: "white",
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    width: "100%",
    textAlign: "center",
    color: "white",
    paddingVertical: 8,
  },
  underline: {
    height: 2,
    width: "80%",
    backgroundColor: "purple",
    borderRadius: 4,
  },
  nextBtnWrapper: {
    marginTop: 10,
    borderRadius: 30,
    padding: 2,
    backgroundColor: "purple",
  },
  nextBtn: {
    backgroundColor: "black",
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  nextText: {
    color: "white",
    fontWeight: "600",
  },
  backArrow: {
    marginTop: 20,
    fontSize: 24,
    color: "white",
  },
});
