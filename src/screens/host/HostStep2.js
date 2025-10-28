// src/screens/host/HostStep2.js
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useHostForm } from "../../store/hostFormStore";

const glass =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const bghost =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function HostStep2() {
  const navigation = useNavigation();

  // Zustand store
  const { title, description, setField } = useHostForm();

  // Local state for validation
  const [localTitle, setLocalTitle] = useState(title);
  const [localDescription, setLocalDescription] = useState(description);

  useEffect(() => {
    console.log("Zustand store ->", { title, description });
  }, [title, description]);

  // Validation
  const validateTitle = (val) =>
    /^[a-zA-Z0-9\s!@#$%^&*()_\-+=:;'",.?]{3,100}$/.test(val.trim());

  const validateDescription = (val) =>
    val.trim().length >= 10 && val.trim().length <= 500;

  const handleNext = () => {
    if (!localTitle.trim() || !localDescription.trim()) {
      Alert.alert("Error", "Please fill in both Title and Description.");
      return;
    }
    if (!validateTitle(localTitle)) {
      Alert.alert(
        "Error",
        "Enter a valid Party Title (3–100 characters, letters/numbers allowed)."
      );
      return;
    }
    if (!validateDescription(localDescription)) {
      Alert.alert(
        "Error",
        "Description must be between 10 and 500 characters."
      );
      return;
    }

    setField("title", localTitle);
    setField("description", localDescription);

    navigation.navigate("HostStep3");
  };

  return (
    <ImageBackground source={{ uri: bghost }} style={styles.background}>
      {/* Logo */}
      <Image source={{ uri: logo1 }} style={styles.logoLeft} />

      <View style={styles.centerWrapper}>
        <View style={styles.card}>
          <View style={styles.cardInner}>
            {/* Icon + Title */}
            <Image source={{ uri: glass }} style={styles.glassIcon} />
            <Text style={styles.title}>Party Details</Text>

            {/* Party Title */}
            <Text style={styles.label}>Party Title</Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter party title"
                placeholderTextColor="#ccc"
                value={localTitle}
                onChangeText={setLocalTitle}
              />
            </View>

            {/* Party Description */}
            <Text style={styles.label}>Description</Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <TextInput
                style={[styles.input, { textAlignVertical: "top" }]}
                placeholder="Enter party description"
                placeholderTextColor="#ccc"
                value={localDescription}
                onChangeText={setLocalDescription}
                multiline
                numberOfLines={3}
              />
            </View>

            {/* Next Button with gradient border */}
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
