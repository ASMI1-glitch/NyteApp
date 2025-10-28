import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MenuBar from "../components/MenuBar"; // ✅ Add this


const logo =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";
const alertLogo =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896692/lytw6cagdrtskydh6ojn.png";
const diamondIcon =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896696/pflayvsispqhuaka45qw.webp";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return setStatus("Please enter a valid email");

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(trimmedEmail)) {
      return setStatus("Please enter a valid email format");
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(
        "https://nytewaitlist.onrender.com/api/waitlist",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: trimmedEmail }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setStatus("✅ Successfully Joined the Waitlist!");
        setEmail("");
      } else {
        setStatus(data.message || "Something went wrong");
      }
    } catch {
      setStatus("Server error. Try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo at top-left */}
      <Image source={{ uri: logo }} style={styles.logo} resizeMode="contain" />
<MenuBar />
      {/* Input card with diamond background */}
      <View style={styles.inputCard}>
        {/* Diamond image centered */}
        <Image
          source={{ uri: diamondIcon }}
          style={styles.diamondBg}
          resizeMode="contain"
        />

        {/* Gradient border + input row */}
        <LinearGradient
          colors={["#a944ff", "#ff3cbb"]}
          style={styles.gradientBorder}
        >
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Enter your Email"
              placeholderTextColor="rgba(255,255,255,0.6)"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={isSubmitting}
              style={styles.button}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Join</Text>
              )}
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>

      {/* Status message */}
      {status ? (
        <View style={styles.statusBox}>
          <Image
            source={{ uri: alertLogo }}
            style={styles.alertIcon}
            resizeMode="contain"
          />
          <Text style={styles.statusText}>{status}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  logo: {
    position: "absolute",
    top: "6%",
    left: "6%",
    width: 98,
    height: 40,
  },

  inputCard: {
    width: "100%",
    maxWidth: 400,
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  diamondBg: {
    position: "absolute",
    width: 550, // controls diamond size
    height: 600,
    opacity: 0.8, // visible but not overpowering
    alignSelf: "center",
  },

  gradientBorder: {
    borderRadius: 16,
    padding: 2,
    width: "100%",
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 60,
  },

  input: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#a844ff0e",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
    marginLeft: 8,
  },

  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },

  statusBox: {
    position: "absolute",
    bottom: "8%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.85)",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  alertIcon: { width: 24, height: 24, marginRight: 8 },
  statusText: { color: "white", fontSize: 14 },
});
