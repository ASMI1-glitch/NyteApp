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
import { useHostForm } from "../../store/hostFormStore"; // ✅ import Zustand store

const glass =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const eventbg =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function HostStep4() {
  const navigation = useNavigation();
  const [dressCode, setDressCode] = useState("");
  const [ageRestriction, setAgeRestriction] = useState("");

  // ✅ Access Zustand's setField function
  const { setField } = useHostForm();

  const handleNext = () => {
    // ✅ Update global store before navigating
    setField("dressCode", dressCode);
    setField("ageRestriction", ageRestriction);

    // ✅ Move to next step
    navigation.navigate("HostStep5");
  };

  return (
    <ImageBackground source={{ uri: eventbg }} style={styles.background}>
      {/* Logo */}
      <Image source={{ uri: logo1 }} style={styles.logoLeft} />

      {/* Center card */}
      <View style={styles.centerWrapper}>
        <View style={styles.card}>
          <View style={styles.cardInner}>
            <Image source={{ uri: glass }} style={styles.glassIcon} />
            <Text style={styles.title}>Dress & Age</Text>

            {/* Dress Code */}
            <Text style={styles.label}>Dress (optional)</Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <TextInput
                style={styles.input}
                placeholder="Formal, Casual, Costume..."
                placeholderTextColor="#ccc"
                value={dressCode}
                onChangeText={setDressCode}
              />
            </View>

            {/* Age Restriction */}
            <Text style={styles.label}>Age (optional)</Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <TextInput
                style={styles.input}
                placeholder="21"
                placeholderTextColor="#ccc"
                value={ageRestriction}
                onChangeText={setAgeRestriction}
                keyboardType="number-pad"
              />
            </View>

            {/* Next Button */}
            <LinearGradient
              colors={["#ff3cbb", "#a944ff"]}
              start={[0, 0]}
              end={[1, 0]}
              style={styles.gradientButtonBorder}
            >
              <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>Next →</Text>
              </TouchableOpacity>
            </LinearGradient>

            {/* Back Button */}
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
    top: 40,
    left: 20,
    width: 70,
    height: 70,
    resizeMode: "contain",
  },
  centerWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  card: { width: "90%", maxWidth: 320, borderRadius: 20, overflow: "hidden" },
  cardInner: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  glassIcon: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    marginBottom: 4,
    opacity: 0.9,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 24,
    textAlign: "center",
  },
  label: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
    textAlign: "center",
  },
  inputWrapper: {
    width: "100%",
    marginBottom: 20,
    alignItems: "center",
  },
  gradientUnderline: {
    height: 2,
    width: "80%",
    borderRadius: 1,
    position: "absolute",
    bottom: 0,
  },
  input: {
    width: "80%",
    color: "#fff",
    textAlign: "center",
    paddingVertical: 6,
    fontSize: 14,
  },
  gradientButtonBorder: {
    borderRadius: 25,
    padding: 2,
    width: "40%",
    marginTop: 28,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#000",
    borderRadius: 21,
    paddingVertical: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
  backArrow: { marginTop: 10 },
  backText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "rgba(255,255,255,0.8)",
  },
});
