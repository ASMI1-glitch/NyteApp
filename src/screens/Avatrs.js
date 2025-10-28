// src/screens/Avatrs.js
import { Picker } from "@react-native-picker/picker"; // ensure installed
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const eventbg =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";

const glass =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";

const avatars = [
  { id: 1, img: "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896711/rzgp0bks5xqgsbb4gxjn.png", desc: "APHRODITE" },
  { id: 2, img: "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896712/eguukiryd81gk1iyque8.png", desc: "POSEIDON" },
  { id: 3, img: "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896713/gp9ulhi4unlrbwpu5sfm.png", desc: "ARES" },
  { id: 4, img: "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896714/kjpdoktcjumljfbjkvat.png", desc: "HERA" },
  { id: 5, img: "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896715/kbe1rdrspwdarlrhsgvg.png", desc: "ZEUS" },
  { id: 6, img: "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896716/odbtuvzypoogy1iqv1zu.png", desc: "ARTEMIS" },
];

export default function Avatrs() {
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const navigation = useNavigation();

  const handleNext = () => {
    if (selectedAvatar) navigation.navigate("Birthday"); // adjust route
  };

  return (
    <ImageBackground source={{ uri: eventbg }} style={styles.background}>
      <StatusBar barStyle="light-content" />
      <View style={styles.overlay} />

      <SafeAreaView style={styles.centerWrapper}>
        <View style={styles.card}>
          <Image source={{ uri: glass }} style={styles.glassIcon} />
          <Text style={styles.title}>Choose your vibe</Text>

          {/* Picker */}
          <View style={styles.inputWrapper}>
            <Picker
              selectedValue={selectedAvatar?.id || ""}
              dropdownIconColor="white"
              style={styles.picker}
              onValueChange={(value) => {
                const avatar = avatars.find((a) => a.id === value);
                setSelectedAvatar(avatar || null);
              }}
            >
              <Picker.Item label="Select an avatar" value="" />
              {avatars.map((avatar) => (
                <Picker.Item key={avatar.id} label={avatar.desc} value={avatar.id} />
              ))}
            </Picker>
            <LinearGradient
              colors={["#ff3cbb", "#a944ff"]}
              start={[0, 0]}
              end={[1, 0]}
              style={styles.gradientUnderline}
            />
          </View>

          {/* Avatar Preview */}
          {selectedAvatar && (
            <View style={styles.avatarPreview}>
              <Image source={{ uri: selectedAvatar.img }} style={styles.avatarImg} />
              <Text style={styles.avatarName}>{selectedAvatar.desc}</Text>
            </View>
          )}

          {/* Next button */}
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
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width, height },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.45)" },
  centerWrapper: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 20 },
  card: {
    width: "92%",
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    padding: 20,
  },
  glassIcon: { width: 50, height: 50, resizeMode: "contain", marginBottom: 10 },
  title: { color: "#fff", fontSize: 16, fontWeight: "600", marginBottom: 20 },
  inputWrapper: { width: "100%", marginBottom: 20, position: "relative", alignItems: "center" },
  picker: { width: "100%", color: "#fff", backgroundColor: "transparent" },
  gradientUnderline: { height: 2, width: "80%", borderRadius: 1, position: "absolute", bottom: 6 },
  avatarPreview: { alignItems: "center", marginTop: 10, marginBottom: 20 },
  avatarImg: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: "rgba(255,255,255,0.35)" },
  avatarName: { color: "#fff", fontWeight: "600", marginTop: 8, fontSize: 14 },
  gradientButtonBorder: { borderRadius: 15, padding: 2, width: "40%" },
  button: { backgroundColor: "#000", borderRadius: 12, paddingVertical: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
