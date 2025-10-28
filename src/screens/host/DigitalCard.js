import {
Poppins_400Regular,
Poppins_500Medium,
Poppins_600SemiBold,
Poppins_700Bold,
useFonts,
} from "@expo-google-fonts/poppins";
import { useNavigation, useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import * as Sharing from "expo-sharing";
import { useMemo, useRef, useState } from "react";
import {
Alert,
Dimensions,
Image,
Platform,
ScrollView,
StyleSheet,
Text,
TouchableOpacity,
View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import ViewShot from "react-native-view-shot";
import darkBg from "../../../assets/image.png";

const { width, height } = Dimensions.get("window");
const logo =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";
const diamondIcon =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896696/pflayvsispqhuaka45qw.webp";

export default function DigitalCard() {
const navigation = useNavigation();
const route = useRoute();
const {
partyId,
title,
location,
date,
startTime,
endTime,
venueName,
venueAddress,
guests = [],
hostName,
} = route.params || {};

const [fontsLoaded] = useFonts({
Poppins_400Regular,
Poppins_500Medium,
Poppins_600SemiBold,
Poppins_700Bold,
});

const [shareIndex, setShareIndex] = useState(0);
const [sharedCount, setSharedCount] = useState(0);
const cardRef = useRef(null);

const qrArray = useMemo(() => {
return guests.map((guest) => {
const gid = guest?.id ?? guest?.guestId ?? guest?._id ?? null;
return JSON.stringify({
partyId,
hostName,
guestId: gid,
legacy: `nyte://${partyId}/${gid ?? "unknown"}`,
});
});
}, [guests, partyId, hostName]);

const plainArray = useMemo(() => {
return guests.map((guest) => {
const gid = guest?.id ?? guest?.guestId ?? guest?._id ?? "unknown";
return `nyte://${partyId}/${gid}`;
});
}, [guests, partyId]);

const formatDate = (d) => {
if (!d) return "";
const dateObj = new Date(d);
return isNaN(dateObj)
? d
: dateObj.toLocaleDateString("en-GB", {
weekday: "long",
day: "numeric",
month: "short",
year: "numeric",
});
};
const formatTime = (t) => {
if (!t) return "";
const possible = new Date(t);
if (!isNaN(possible.getTime())) {
return possible.toLocaleTimeString("en-US", {
hour: "numeric",
minute: "2-digit",
hour12: true,
});
}
const parts = (t || "").split(":").map((s) => parseInt(s, 10));
if (parts.length >= 2 && !isNaN(parts[0])) {
const d = new Date();
d.setHours(parts[0], parts[1] || 0);
return d.toLocaleTimeString("en-US", {
hour: "numeric",
minute: "2-digit",
hour12: true,
});
}
return t;
};

const handleShare = async () => {
if (!cardRef.current) return;
if (sharedCount >= guests.length) {
Alert.alert("⚠ Limit Reached", "All invitations have been shared.");
return;
}

const jsonValue = qrArray[shareIndex] ?? qrArray[qrArray.length - 1];
const plainValue = plainArray[shareIndex] ?? plainArray[plainArray.length - 1];

try {
const parsed = JSON.parse(jsonValue || "{}");
if (!parsed.guestId || parsed.guestId === "null" || parsed.guestId === "unknown") {
Alert.alert("⚠ Missing guest id", "This guest has no valid ID in payload.");
}
} catch (e) {
console.warn("⚠ QR JSON parse failed:", e);
}

try {
const uri = await cardRef.current.capture();
if (!(await Sharing.isAvailableAsync())) {
Alert.alert("Sharing not available on this device");
return;
}
await Sharing.shareAsync(uri);
setSharedCount((prev) => prev + 1);
setShareIndex((prev) => Math.min(prev + 1, guests.length - 1));
} catch (err) {
Alert.alert("❌ Share error", err.message || String(err));
}
};

if (!fontsLoaded) return null;
if (!guests || guests.length <= 0)
return (
<View style={styles.errorContainer}>
<Text style={styles.errorTitle}>⚠ Invalid Guest Count</Text>
<Text style={styles.errorText}>Please enter a positive number of guests.</Text>
</View>
);

const visibleQrValue = qrArray[shareIndex] ?? qrArray[qrArray.length - 1];

return (
<ScrollView contentContainerStyle={styles.container}>
<View style={styles.fullScreen}>
<Image source={{ uri: diamondIcon }} style={styles.diamondLeft} />
<Image source={{ uri: diamondIcon }} style={styles.diamondRight} />
<Image source={{ uri: logo }} style={styles.logo} resizeMode="contain" />

{/* Wrap entire shareable card inside ViewShot */}
<ViewShot
ref={cardRef}
options={{ format: "png", quality: 1, result: "tmpfile" }}
style={{ width: "100%", backgroundColor: "transparent" }}
>
<View style={styles.card}>
<Image source={darkBg} style={styles.topImage} resizeMode="cover" />

<LinearGradient
colors={["rgba(154,91,255,0.4)", "rgba(47,149,208,0.8)", "#18236A"]}
start={{ x: 0.5, y: 0 }}
end={{ x: 0.5, y: 1 }}
style={styles.gradientSection}
>
<Image
source={{ uri: diamondIcon }}
style={styles.infoGridDiamond}
resizeMode="contain"
/>

<Text style={styles.inviteText}>Hi there! You are invited</Text>

<View style={styles.infoGrid}>
<View style={styles.infoRow}>
<View style={styles.cell}>
<Text style={styles.label}>EVENT</Text>
<Text style={styles.value}>{title || "Party Night"}</Text>
</View>
<View style={[styles.cell, styles.rightAligned]}>
<Text style={styles.label}>VENUE</Text>
<Text style={[styles.value, styles.rightValue]}>
{venueAddress || venueName || location || "N/A"}
</Text>
</View>
</View>

<View style={styles.infoRow}>
<View style={styles.cell}>
<Text style={styles.label}>DATE</Text>
<Text style={styles.value}>{formatDate(date)}</Text>
</View>
<View style={[styles.cell, styles.rightAligned]}>
<Text style={styles.label}>TIME</Text>
<Text style={[styles.value, styles.rightValue]}>
{`${formatTime(startTime)} to ${formatTime(endTime)}`}
</Text>
</View>
</View>

<View style={styles.infoRow}>
<View style={styles.cell}>
<Text style={styles.label}>HOST</Text>
<Text style={styles.value}>{hostName || "N/A"}</Text>
</View>
<View style={[styles.cell, styles.rightAligned]}>
<Text style={styles.label}>TICKET ID</Text>
<TouchableOpacity
onPress={() => partyId && Alert.alert("Full Ticket ID", partyId)}
>
<Text style={[styles.value, styles.rightValue]}>
{partyId ? `${partyId.slice(0, 8)}...` : "N/A"}
</Text>
</TouchableOpacity>
</View>
</View>
</View>

<View style={styles.separator} />

<View style={styles.qrSection}>
<Image source={{ uri: diamondIcon }} style={styles.qrDiamond} />
<QRCode
value={visibleQrValue}
size={150}
backgroundColor="transparent"
color="#FFFFFF"
/>
<Text style={styles.sharedCount}>
Shared {sharedCount}/{guests.length}
</Text>
</View>
</LinearGradient>
</View>
</ViewShot>

{/* Buttons outside ViewShot */}
<View style={styles.buttonRow}>
<TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
<Text style={styles.buttonText}>Back</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.scanButton} onPress={handleShare}>
<Text style={styles.buttonText}>Share</Text>
</TouchableOpacity>
</View>

<View style={{ alignItems: "center", marginTop: 15 }}>
<TouchableOpacity
style={styles.scanButton}
onPress={() => navigation.navigate("FinalReview")}
>
<Text style={styles.buttonText}>Next</Text>
</TouchableOpacity>
</View>
</View>
</ScrollView>
);
}

const styles = StyleSheet.create({
container: { flexGrow: 1, backgroundColor: "#05060F", alignItems: "center", paddingVertical: 44 },
fullScreen: { flex: 1, alignItems: "center", justifyContent: "center" },
card: {
width: width * 0.9,
minHeight: height * 0.6,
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
inviteText: {
position: "absolute",
top: 18,
left: 20,
fontFamily: "Poppins",
fontWeight: "700",
fontSize: 16,
lineHeight: 28,
color: "#FFFFFF",
},
infoGridDiamond: {
position: "absolute",
top: "35%",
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
qrDiamond: { position: "absolute", width: 20, height: 20, opacity: 0.01 },
sharedCount: { color: "#AAA", marginTop: 12, fontSize: 13 },
buttonRow: {
flexDirection: "row",
justifyContent: "space-evenly",
marginTop: 35,
marginBottom: Platform.OS === "android" ? 30 : 15,
gap: 20,
},
backButton: {
borderWidth: 1,
borderColor: "#fff",
paddingVertical: 10,
paddingHorizontal: 30,
borderRadius: 12,
backgroundColor: "rgba(255,255,255,0.08)",
},
scanButton: {
borderWidth: 1,
borderColor: "#fff",
paddingVertical: 10,
paddingHorizontal: 30,
borderRadius: 12,
backgroundColor: "rgba(255,255,255,0.08)",
},
buttonText: { color: "#fff", fontWeight: "600" },
errorContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#000" },
errorTitle: { fontSize: 20, color: "red", fontWeight: "bold" },
errorText: { fontSize: 14, color: "#ccc", marginTop: 10 },
});