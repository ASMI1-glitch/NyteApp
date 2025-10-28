import { useNavigation, useRoute } from "@react-navigation/native";
import axios from "axios";
import { CameraView, useCameraPermissions } from "expo-camera";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
Alert,
Dimensions,
Image,
SafeAreaView,
StyleSheet,
Text,
TouchableOpacity,
View,
} from "react-native";
import { useHostForm } from "../store/hostFormStore";

const logo1 =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";
const diamondIcon =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896696/pflayvsispqhuaka45qw.webp";

export default function QRScanner() {
const [permission, requestPermission] = useCameraPermissions();
const [scanned, setScanned] = useState(false);
const [scannerActive, setScannerActive] = useState(false);
const [lastScan, setLastScan] = useState(null);
const navigation = useNavigation();
const route = useRoute();

// ✅ Zustand store access
const { guests: storeGuests = [], updateGuest } = useHostForm();

// ✅ If route has party data, use that. Otherwise, fallback to store.
const partyFromRoute = route.params?.party;
const guests = partyFromRoute?.guests || storeGuests;

const { width, height } = Dimensions.get("window");

// ✅ Dynamic guest stats
const totalGuests = guests.length;
const arrivedGuests = guests.filter((g) => g.scanned).length;
const remainingGuests = totalGuests - arrivedGuests;

useEffect(() => {
if (permission && !permission.granted) requestPermission();
}, [permission]);

const handleBarCodeScanned = async ({ type, data }) => {
if (scanned) return;
setScanned(true);
setLastScan({ type, data });

let partyId, guestId;
try {
const parsed = JSON.parse(data);
partyId = parsed.partyId;
guestId = parsed.guestId;
if (!partyId || !guestId) throw new Error();
} catch {
Alert.alert("❌ Invalid QR", "QR must contain partyId and guestId");
setScannerActive(false);
return;
}

try {
const response = await axios.post(
`https://nytewaitlist.onrender.com/api/parties/${partyId}/${guestId}`
);
Alert.alert("✅ Guest Arrived", response.data.message || "Marked as present");
updateGuest(guestId, "scanned", true);
} catch (err) {
const msg = err.response?.data?.message || "Server error";
Alert.alert("❌ Scan Failed", msg);
} finally {
setScannerActive(false);
}
};

if (!permission)
return <Text style={styles.info}>⌛ Requesting camera permission...</Text>;

if (!permission.granted)
return (
<View style={styles.center}>
<Text style={styles.info}>🚫 No access to camera</Text>
<TouchableOpacity style={styles.buttonAccent} onPress={requestPermission}>
<Text style={styles.buttonText}>Grant Camera Permission</Text>
</TouchableOpacity>
</View>
);

return (
<SafeAreaView style={styles.safeArea}>
<LinearGradient
colors={[
"rgba(24,36,105,0.08)",
"rgba(47,148,208,0.04)",
"rgba(154,91,255,0)",
]}
start={{ x: 0.5, y: 1 }}
end={{ x: 0.5, y: 0 }}
style={[styles.container, { width, height }]}
>
{/* Top Section */}
<View style={styles.topSection}>
<Image source={{ uri: diamondIcon }} style={styles.diamondTopLeft} />
<Image source={{ uri: diamondIcon }} style={styles.diamondTopRight} />
<Image source={{ uri: logo1 }} style={styles.logoTopCenter} />
</View>

{/* 🌫️ Glassy container */}
<LinearGradient
colors={[
"rgba(24, 36, 105, 0.14)",
"rgba(47, 149, 208, 0.11)",
"rgba(154, 91, 255, 0.26)",
]}
locations={[0, 0.55, 1]}
start={{ x: 0.5, y: 1 }}
end={{ x: 0.5, y: 0 }}
style={styles.glassyContainer}
>
<View style={styles.innerShadow} />

{/* Scanner */}
<View style={styles.scannerWrapper}>
<View style={styles.scannerContainer}>
{scannerActive ? (
<CameraView
style={styles.camera}
facing="back"
onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
/>
) : (
<View style={styles.placeholder}>
<Text style={styles.placeholderText}>
Tap Start to begin scanning
</Text>
</View>
)}
</View>
</View>

{/* Control Buttons */}
<View style={styles.controls}>
{["Start", "Stop", "Reset"].map((label, idx) => (
<LinearGradient
key={idx}
colors={["rgba(154,91,255,0.25)", "rgba(24,35,106,0.25)"]}
start={{ x: 0.5, y: 0.5 }}
end={{ x: 1, y: 1 }}
style={styles.gradientBorder}
>
<TouchableOpacity
style={styles.controlButton}
onPress={() => {
if (label === "Start") {
setScanned(false);
setScannerActive(true);
} else if (label === "Stop") {
setScannerActive(false);
} else {
setScanned(false);
setScannerActive(false);
setLastScan(null);
}
}}
>
<Text style={styles.controlText}>{label}</Text>
</TouchableOpacity>
</LinearGradient>
))}
</View>

{/* ✅ Dynamic Guest Info */}
<View style={styles.guestInfo}>
{[
{ num: arrivedGuests.toString(), label: "Checked-in" },
{ num: remainingGuests.toString(), label: "Remaining" },
{ num: `${arrivedGuests}/${totalGuests}`, label: "Invite Sent" },
].map((item, idx) => (
<LinearGradient
key={idx}
colors={["rgba(154,91,255,0.25)", "rgba(24,35,106,0.25)"]}
start={{ x: 0.5, y: 0.5 }}
end={{ x: 1, y: 1 }}
style={styles.infoBox}
>
<Text style={styles.infoNumber}>{item.num}</Text>
<Text style={styles.infoLabel}>{item.label}</Text>
</LinearGradient>
))}
</View>
</LinearGradient>

{/* Back Button + Tip */}
<View style={styles.bottomSection}>
<LinearGradient
colors={["#FF3CBB", "#9A5BFF"]}
start={{ x: 0, y: 0 }}
end={{ x: 1, y: 0 }}
style={styles.backButtonBorder}
>
<TouchableOpacity
style={styles.backButtonInner}
onPress={() => navigation.goBack()}
>
<Text style={styles.backButtonText}>Back</Text>
</TouchableOpacity>
</LinearGradient>
<Text style={styles.tipText}>
Tip: Increase screen brightness for faster scans.
</Text>
</View>
</LinearGradient>
</SafeAreaView>
);
}

// (your same styles below untouched)
const styles = StyleSheet.create({
safeArea: { flex: 1, backgroundColor: "#000" },
container: { alignItems: "center", justifyContent: "flex-start", paddingVertical: 24 },
topSection: {
position: "absolute",
top: 15,
left: 0,
right: 0,
flexDirection: "row",
alignItems: "center",
justifyContent: "space-between",
paddingHorizontal: 20,
},
diamondTopLeft: { width: 34, height: 34, resizeMode: "contain" },
diamondTopRight: { width: 34, height: 34, resizeMode: "contain" },
logoTopCenter: {
position: "absolute",
top: 70,
left: "58%",
transform: [{ translateX: -40 }],
width: 82,
height: 38,
resizeMode: "contain",
},
glassyContainer: {
width: "90%",
borderRadius: 16,
paddingVertical: 28,
paddingHorizontal: 12,
marginTop: 120,
alignItems: "center",
justifyContent: "center",
backgroundColor: "rgba(24,36,105,0.08)",
shadowColor: "#18236a92",
shadowOffset: { width: 0, height: 8 },
shadowOpacity: 0.1,
shadowRadius: 10,
elevation: 8,
overflow: "hidden",
},
innerShadow: {
...StyleSheet.absoluteFillObject,
shadowColor: "#9A5BFF",
shadowOffset: { width: 0, height: -10 },
shadowOpacity: 0.24,
shadowRadius: 23,
},
scannerWrapper: { width: "100%", borderRadius: 18, marginBottom: 25 },
scannerContainer: {
width: "100%",
aspectRatio: 1.1,
borderRadius: 18,
borderWidth: 1,
borderColor: "#000",
overflow: "hidden",
justifyContent: "center",
alignItems: "center",
backgroundColor: "#000",
},
camera: { width: "100%", height: "100%" },
placeholder: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#000" },
placeholderText: { color: "#fff", fontSize: 12, opacity: 0.85 },
controls: { flexDirection: "row", justifyContent: "space-between", width: "100%", marginBottom: 18 },
gradientBorder: { flex: 1, marginHorizontal: 4, borderRadius: 10, padding: 1 },
controlButton: { height: 44, borderRadius: 9, justifyContent: "center", alignItems: "center" },
controlText: { color: "#fff", fontSize: 12, fontWeight: "600" },
guestInfo: { flexDirection: "row", justifyContent: "space-between", width: "100%", marginBottom: 10 },
infoBox: { flex: 1, marginHorizontal: 4, height: 65, borderRadius: 12, justifyContent: "center", alignItems: "center" },
infoNumber: { color: "#fff", fontWeight: "700", fontSize: 18 },
infoLabel: { color: "#ddd", fontSize: 12 },
bottomSection: { marginTop: 45, alignItems: "center" },
backButtonBorder: { width: 90, height: 35, borderRadius: 10, padding: 0.5, marginBottom: 20 },
backButtonInner: { flex: 1, borderRadius: 10, justifyContent: "center", alignItems: "center", backgroundColor: "#000" },
backButtonText: { color: "#fff", fontSize: 14, fontWeight: "600" },
tipText: { fontSize: 11, color: "#fff", opacity: 0.8, textAlign: "center", marginBottom: 10 },
info: { color: "#ccc", textAlign: "center" },
center: { flex: 1, justifyContent: "center", alignItems: "center" },
});