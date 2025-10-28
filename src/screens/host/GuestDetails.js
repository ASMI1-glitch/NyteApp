import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useHostForm } from "../../store/hostFormStore";

const glass =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const eventbg =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function GuestDetails() {
  const navigation = useNavigation();
  const { guests, setGuestsByCount } = useHostForm();
  const [guestCount, setGuestCount] = useState("");

  const handleConfirm = () => {
    const count = parseInt(guestCount, 10);
    if (isNaN(count) || count <= 0) {
      Alert.alert("Invalid Input", "Please enter a valid positive number.");
      return;
    }
    if (count > 10) {
      Alert.alert("Limit Exceeded", "Free plan allows max 10 guests.");
      return;
    }
    setGuestsByCount(count); // ✅ Generates guests with unique IDs
    Alert.alert("Success", `${count} guest slots generated successfully!`);
  };

  return (
    <ImageBackground source={{ uri: eventbg }} style={styles.background}>
      {/* Logo */}
      <Image source={{ uri: logo1 }} style={styles.logoLeft} />

      {/* Center Card */}
      <ScrollView contentContainerStyle={styles.centerWrapper}>
        <View style={styles.card}>
          <View style={styles.cardInner}>
            <Image source={{ uri: glass }} style={styles.glassIcon} />
            <Text style={styles.title}>Guest Details</Text>

            {/* Guest Count */}
            <Text style={styles.label}>Number of Guests</Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter guest count"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
                value={guestCount}
                onChangeText={setGuestCount}
              />
            </View>

            <LinearGradient
              colors={["#ff3cbb", "#a944ff"]}
              start={[0, 0]}
              end={[1, 0]}
              style={styles.gradientButtonBorder}
            >
              <TouchableOpacity style={styles.button} onPress={handleConfirm}>
                <Text style={styles.buttonText}>Confirm</Text>
              </TouchableOpacity>
            </LinearGradient>

            {/* Guest Slots */}
            {guests.length > 0 && (
              <View style={styles.guestListContainer}>
                <Text style={styles.guestListHeading}>Generated Guest Slots</Text>
                {guests.map((item, index) => (
                  <Text key={item.id} style={styles.guestText}>
                    Guest {index + 1} ID: {item.id}
                  </Text>
                ))}
              </View>
            )}

            {/* Next Button */}
            <LinearGradient
              colors={["#ff3cbb", "#a944ff"]}
              start={[0, 0]}
              end={[1, 0]}
              style={styles.gradientButtonBorder}
            >
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  if (guests.length === 0) {
                    Alert.alert("No Guests", "Please generate guest slots first.");
                    return;
                  }
                  navigation.navigate("Review"); // adjust your target screen
                }}
              >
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
      </ScrollView>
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
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 40,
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
    width: "50%",
    marginTop: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#000",
    borderRadius: 21,
    paddingVertical: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
  guestListContainer: {
    width: "100%",
    marginTop: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  guestListHeading: {
    fontSize: 16,
    fontWeight: "600",
    color: "#a78bfa",
    marginBottom: 8,
  },
  guestText: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 4,
  },
  backArrow: { marginTop: 10 },
  backText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "rgba(255,255,255,0.8)",
  },
});
