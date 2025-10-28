// Birthday.js
import DateTimePicker from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const glass =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const eventbg =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function Birthday() {
  const [birthday, setBirthday] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const navigation = useNavigation();

  const handleNext = () => {
    if (birthday) {
      navigation.navigate("Email"); // adjust route
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: eventbg }} style={styles.bg} />
      <Image source={{ uri: logo1 }} style={styles.logo} />

      <View style={styles.card}>
        <Image source={{ uri: glass }} style={styles.glassIcon} />
        <Text style={styles.title}>When is your birthday?</Text>

        {/* Date Picker */}
        <TouchableOpacity
          style={styles.inputWrapper}
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.inputText}>
            {birthday ? birthday.toLocaleDateString() : "Select your birthday"}
          </Text>
          <LinearGradient
            colors={["#ff3cbb", "#a944ff"]}
            start={[0, 0]}
            end={[1, 0]}
            style={styles.gradientUnderline}
          />
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={birthday || new Date()}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={(event, selectedDate) => {
              setShowPicker(false);
              if (selectedDate) setBirthday(selectedDate);
            }}
          />
        )}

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

        {/* Back Arrow */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  bg: { ...StyleSheet.absoluteFillObject, resizeMode: "cover" },
  logo: { position: "absolute", top: 40, left: 20, width: 60, height: 60, resizeMode: "contain" },
  card: {
    width: "85%",
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    padding: 20,
  },
  glassIcon: { width: 50, height: 50, resizeMode: "contain", marginBottom: 10 },
  title: { color: "#fff", fontSize: 16, fontWeight: "600", marginBottom: 20 },
  inputWrapper: { width: "100%", alignItems: "center", marginBottom: 30, paddingVertical: 8 },
  inputText: { fontSize: 16, color: "#fff", textAlign: "center" },
  gradientUnderline: { height: 2, width: "70%", borderRadius: 1, marginTop: 6 },
  gradientButtonBorder: { borderRadius: 15, padding: 2, width: "40%", marginBottom: 20 },
  button: { backgroundColor: "#000", borderRadius: 12, paddingVertical: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  backText: { fontSize: 24, fontWeight: "bold", color: "rgba(255,255,255,0.8)" },
});
