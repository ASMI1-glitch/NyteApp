import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import {
  Dimensions,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import imageBg from "../../../assets/image.png";
import { useHostForm } from "../../store/hostFormStore";

const { width, height } = Dimensions.get("window");

const logo1 =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";
const diamondIcon =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896696/pflayvsispqhuaka45qw.webp";

export default function FinalReview() {
  const navigation = useNavigation();
  const {
    location,
    date,
    startTime,
    endTime,
    venueName,
    venueAddress,
    hostName,
    partyId,
    dressCode,
  } = useHostForm();

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const date = new Date(timeStr);
    if (isNaN(date.getTime())) return "";
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const renderTime = () => {
    const start = formatTime(startTime);
    const end = formatTime(endTime);
    if (start && end) return `${start} – ${end}`;
    return start || end || "N/A";
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0f1625" }}>
      <LinearGradient
        colors={["rgba(24,35,106,0.3)", "rgba(154,91,255,0.08)"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.fullScreen}>
        <Image source={{ uri: diamondIcon }} style={styles.diamondLeft} />
        <Image source={{ uri: diamondIcon }} style={styles.diamondRight} />
        <Image source={{ uri: logo1 }} style={styles.logo} resizeMode="contain" />

        <View style={styles.card}>
          <Image source={imageBg} style={styles.topImage} resizeMode="cover" />

          <LinearGradient
            colors={[
              "rgba(154,91,255,0.4)",
              "rgba(47,149,208,0.8)",
              "#18236A",
            ]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.gradientSection}
          >
            {/* Background diamond behind info grid */}
            <Image
              source={{ uri: diamondIcon }}
              style={styles.infoGridDiamond}
              resizeMode="contain"
            />

            <Text style={styles.inviteText}>Hi there! You are invited</Text>

            {/* Event Info */}
            <View style={styles.infoGrid}>
              {/* Row 1 */}
              <View style={styles.infoRow}>
                <View style={styles.cell}>
                  <Text style={styles.label}>DATE</Text>
                  <Text style={styles.value}>{formatDate(date) || "N/A"}</Text>
                </View>
                <View style={[styles.cell, styles.rightAligned]}>
                  <Text style={styles.label}>VENUE</Text>
                  <Text style={[styles.value, styles.rightValue]}>
                    {venueAddress || venueName || location || "N/A"}
                  </Text>
                </View>
              </View>

              {/* Row 2 */}
              <View style={styles.infoRow}>
                <View style={styles.cell}>
                  <Text style={styles.label}>TIME</Text>
                  <Text style={styles.value}>{renderTime()}</Text>
                </View>
                <View style={[styles.cell, styles.rightAligned]}>
                  <Text style={styles.label}>HOST</Text>
                  <Text style={[styles.value, styles.rightValue]}>
                    {hostName || "N/A"}
                  </Text>
                </View>
              </View>

              {/* Row 3 */}
              <View style={styles.infoRow}>
                <View style={styles.cell}>
                  <Text style={styles.label}>AGE</Text>
                  <Text style={styles.value}>18+</Text>
                </View>
                <View style={[styles.cell, styles.rightAligned]}>
                  <Text style={styles.label}>DRESS CODE</Text>
                  <Text style={[styles.value, styles.rightValue]}>
                    {dressCode || "—"}
                  </Text>
                </View>
              </View>

              {/* Row 4 - Ticket ID with truncation and click */}
              <View style={styles.infoRow}>
                <View style={styles.cell}>
                  <Text style={styles.label}>TICKET ID</Text>
                  <TouchableOpacity
                    onPress={() => {
                      if (partyId) Alert.alert("Full Ticket ID", partyId);
                    }}
                  >
                    <Text style={styles.value}>
                      {partyId ? `${partyId.slice(0, 8)}...` : "N/A"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={styles.separator} />

            <View style={styles.qrSection}>
              <Image source={{ uri: diamondIcon }} style={styles.qrDiamond} />
              <TouchableOpacity
                onPress={() => navigation.navigate("DigitalCard", { partyId })}
              >
                <Image
                  source={{
                    uri: `https://api.qrserver.com/v1/create-qr-code/?data=https://nyte.app/card/${partyId}&size=150x150`,
                  }}
                  style={styles.qrImage}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Text style={styles.buttonText}>Back</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.scanButton}
                onPress={() => navigation.navigate("QRScanner")}
              >
                <Text style={styles.buttonText}>Scan</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: { flex: 1, alignItems: "center", justifyContent: "center" },
  card: {
    width: width * 0.9,
    minHeight: height * 0.9,
    borderRadius: 24,
    backgroundColor: "rgba(12,20,50,0.9)",
    overflow: "hidden",
    marginTop: 60,
    marginBottom: Platform.OS === "android" ? 20 : 0,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  logo: { position: "absolute", top: 35, alignSelf: "center", width: 80, height: 20 },
  diamondLeft: { position: "absolute", top: 30, left: 30, width: 24, height: 24 },
  diamondRight: { position: "absolute", top: 30, right: 30, width: 24, height: 24 },
  topImage: { width: "100%", height: height * 0.16 },
  gradientSection: { flex: 1, padding: 20, justifyContent: "space-between" },
  inviteText: { position: "absolute", top: 18, left: 20, fontFamily: "Poppins", fontWeight: "700", fontSize: 16, lineHeight: 28, color: "#FFFFFF" },
  infoGridDiamond: {
    position: "absolute",
    top: "25%",
    left: "55%",
    width: 430,
    height: 430,
    opacity: 0.18,
    transform: [{ translateX: -215 }, { translateY: -215 }],
    zIndex: 0,
  },
  infoGrid: { gap: 10, marginTop: 40 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", gap: 10 },
  cell: { flex: 1 },
  rightAligned: { alignItems: "flex-end" },
  label: { color: "#cbd5e1", fontSize: 12, fontWeight: "500", marginBottom: 2 },
  value: { color: "#fff", fontSize: 14, fontWeight: "600", lineHeight: 18 },
  rightValue: { textAlign: "right" },
  separator: {
    width: "88%",
    height: 0,
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    alignSelf: "center",
    marginVertical: 40,
    borderRadius: 1,
  },
  qrSection: { alignItems: "center", marginTop: 10 },
  qrDiamond: { position: "absolute", width: 200, height: 200, opacity: 0.3 },
  qrImage: { width: 140, height: 140 },
  buttonRow: { flexDirection: "row", justifyContent: "space-evenly", marginTop: 35, marginBottom: Platform.OS === "android" ? 30 : 15 },
  backButton: { borderWidth: 1, borderColor: "#fff", paddingVertical: 10, paddingHorizontal: 30, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.08)" },
  scanButton: { borderWidth: 1, borderColor: "#fff", paddingVertical: 10, paddingHorizontal: 30, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.08)" },
  buttonText: { color: "#fff", fontWeight: "600" },
});
