// src/screens/host/HostStep3.js
import DateTimePicker from "@react-native-community/datetimepicker"; // ✅ native date/time picker
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useHostForm } from "../../store/hostFormStore"; // Zustand store

const glass =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const eventbg =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function HostStep3() {
  const navigation = useNavigation();

  // Zustand fields
  const { date, startTime, endTime, setField } = useHostForm();

  // Local state
  const [localDate, setLocalDate] = useState(date ? new Date(date) : new Date());
  const [localStart, setLocalStart] = useState(startTime ? new Date(startTime) : new Date());
  const [localEnd, setLocalEnd] = useState(endTime ? new Date(endTime) : new Date());

  const [showDate, setShowDate] = useState(false);
  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  useEffect(() => {
    console.log("Zustand store ->", { date, startTime, endTime });
  }, [date, startTime, endTime]);

  // Validation
  const isValidDate = (val) => {
    if (!val) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(val);
    return chosen >= today;
  };

  const isValidTimeRange = (start, end) => start < end;

  const handleNext = () => {
    if (!localDate || !localStart || !localEnd) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    if (!isValidDate(localDate)) {
      Alert.alert("Error", "Party date must be today or in the future.");
      return;
    }
    if (!isValidTimeRange(localStart, localEnd)) {
      Alert.alert("Error", "End time must be later than start time.");
      return;
    }

    setField("date", localDate.toISOString());
    setField("startTime", localStart.toISOString());
    setField("endTime", localEnd.toISOString());

    navigation.navigate("HostStep4");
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
            <Text style={styles.title}>Party Date & Time</Text>

            {/* Party Date */}
            <Text style={styles.label}>Party Date</Text>
            <TouchableOpacity
              style={styles.inputWrapper}
              onPress={() => setShowDate(true)}
            >
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <Text style={styles.input}>
                {localDate ? localDate.toDateString() : "Select Date"}
              </Text>
            </TouchableOpacity>
            {showDate && (
              <DateTimePicker
                value={localDate}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                minimumDate={new Date()}
                onChange={(event, selected) => {
                  setShowDate(false);
                  if (selected) setLocalDate(selected);
                }}
              />
            )}

            {/* Start Time */}
            <Text style={styles.label}>Start Time</Text>
            <TouchableOpacity
              style={styles.inputWrapper}
              onPress={() => setShowStart(true)}
            >
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <Text style={styles.input}>
                {localStart
                  ? localStart.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                  : "Select Start Time"}
              </Text>
            </TouchableOpacity>
            {showStart && (
              <DateTimePicker
                value={localStart}
                mode="time"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                onChange={(event, selected) => {
                  setShowStart(false);
                  if (selected) setLocalStart(selected);
                }}
              />
            )}

            {/* End Time */}
            <Text style={styles.label}>End Time</Text>
            <TouchableOpacity
              style={styles.inputWrapper}
              onPress={() => setShowEnd(true)}
            >
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <Text style={styles.input}>
                {localEnd
                  ? localEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                  : "Select End Time"}
              </Text>
            </TouchableOpacity>
            {showEnd && (
              <DateTimePicker
                value={localEnd}
                mode="time"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                onChange={(event, selected) => {
                  setShowEnd(false);
                  if (selected) setLocalEnd(selected);
                }}
              />
            )}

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
