import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useRef, useState } from "react";
import {
ActivityIndicator,
Image,
Linking,
Modal,
ScrollView,
StyleSheet,
Text,
TouchableOpacity,
View,
Platform,
} from "react-native";
import uuid from "react-native-uuid";
import { useHostForm } from "../../store/hostFormStore";

const logo =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";
const diamond =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/diamondbg.png";

export default function Review() {
const navigation = useNavigation();
const [showGuests, setShowGuests] = useState(false);
const [isSubmitting, setIsSubmitting] = useState(false);
const lastSubmitTime = useRef(null);
const [showPopup, setShowPopup] = useState(false);
const [popupText, setPopupText] = useState("");

const {
hostName,
hostContact,
title,
description,
date,
startTime,
endTime,
dressCode,
ageRestriction,
venueName,
venueAddress,
guests,
updateGuest,
partyId,
setPartyId,
} = useHostForm();

const finalPartyId = partyId || uuid.v4();
if (!partyId) setPartyId(finalPartyId);

const payload = {
partyId: finalPartyId,
hostName,
hostContact,
title,
description,
date,
startTime,
endTime,
dressCode,
ageRestriction,
venueName,
venueAddress,
guests: guests.map((g) => ({
id: g.id,
name: g.name || "",
phone: g.phone || "",
scanned: g.scanned || false,
})),
};

const redirectToCard = () => {
navigation.navigate("DigitalCard", {
partyId: finalPartyId,
hostName,
title,
venueName,
venueAddress,
date,
startTime,
endTime,
dressCode,
ageRestriction,
guests,
});
};

const handleSubmitOrSave = async (action) => {
if (isSubmitting) return;
setIsSubmitting(true);

if (!guests.length) {
setPopupText("Please generate at least one guest.");
setShowPopup(true);
setIsSubmitting(false);
return;
}

const now = Date.now();
if (lastSubmitTime.current && now - lastSubmitTime.current < 5 * 60 * 1000) {
setPopupText("You already submitted this party! Redirecting...");
setShowPopup(true);
setIsSubmitting(false);
return;
}

try {
const response = await axios.post(
"https://nytewaitlist.onrender.com/api/parties",
payload
);

response.data.guests.forEach((guest) => {
updateGuest(guest.id, "id", guest.id);
});

lastSubmitTime.current = now;

setPopupText(
`Your Party ID is:\n\n${finalPartyId}\n\nPlease note it down for future reference.`
);
setShowPopup(true);

} catch (error) {
console.error(error.response?.data || error.message);

if (error.response?.status === 409) {
const lastTime = lastSubmitTime.current;
if (lastTime && now - lastTime < 5 * 60 * 1000) {
setPopupText("Already Saved. Redirecting to your digital card...");
setShowPopup(true);
} else {
setPopupText("This event key already exists. Please create a new event.");
setShowPopup(true);
}
} else {
setPopupText("Error saving or submitting data.");
setShowPopup(true);
}
} finally {
setIsSubmitting(false);
}
};

function formatTime(time) {
if (!time) return "—";
let dateObj;
if (typeof time === "string") {
dateObj = new Date(time);
if (isNaN(dateObj.getTime())) return time;
} else if (time instanceof Date) {
dateObj = time;
} else {
return time;
}
let hours = dateObj.getHours();
let minutes = dateObj.getMinutes();
const ampm = hours >= 12 ? "PM" : "AM";
const h = hours % 12 || 12;
const m = minutes.toString().padStart(2, "0");
return `${h}:${m} ${ampm}`;
}

const openMaps = () => {
const query = encodeURIComponent(`${venueName || ""} ${venueAddress || ""}`);
const url = Platform.select({
ios: `maps://?q=${query}`,
android: `geo:0,0?q=${query}`,
});
Linking.openURL(url).catch(() => {
const webUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
Linking.openURL(webUrl);
});
};

return (
<>
<LinearGradient
colors={["rgba(10,16,45,1)", "rgba(24,36,105,0.9)", "rgba(154,91,255,0.15)"]}
style={styles.fullScreen}
>
{/* Static shadow diamond behind the form */}
<Image source={{ uri: diamond }} style={styles.bgDiamond} />

{/* Top-left decorative diamond */}
<Image source={{ uri: diamond }} style={styles.topLeftDiamond} />

{/* Top-right decorative diamond */}
<Image source={{ uri: diamond }} style={styles.topRightDiamond} />

<Image source={{ uri: logo }} style={styles.logo} />

<LinearGradient
colors={["rgba(18,25,60,0.95)","rgba(28,30,75,0.92)","rgba(47,149,208,0.15)"]}
style={styles.card}
>
<ScrollView
showsVerticalScrollIndicator={false}
style={styles.formScroll}
contentContainerStyle={styles.formScrollContent}
>
<View style={styles.field}>
<Text style={styles.label}>Event Title</Text>
<Text style={styles.value}>{title || "Untitled Event"}</Text>
</View>

<View style={styles.row}>
<View style={styles.fieldHalf}>
<Text style={styles.label}>Date</Text>
<Text style={styles.value}>
{new Date(date).toLocaleDateString("en-IN", {
day: "numeric",
month: "short",
year: "numeric",
})}
</Text>
</View>
<View style={styles.fieldHalf}>
<Text style={styles.label}>Time</Text>
<Text style={styles.value}>
{formatTime(startTime)} – {formatTime(endTime)}
</Text>
</View>
</View>

<View style={styles.field}>
<Text style={styles.label}>Venue</Text>
<Text
style={[styles.value, styles.link]}
onPress={openMaps}
>
{venueName} {venueAddress ? `, ${venueAddress}` : ""} (Open in Maps)
</Text>
</View>

<View style={styles.row}>
<View style={styles.fieldHalf}>
<Text style={styles.label}>Host</Text>
<Text style={styles.value}>{hostName}</Text>
</View>
<View style={styles.fieldHalf}>
<Text style={styles.label}>Phone</Text>
<Text style={styles.value}>{hostContact}</Text>
</View>
</View>

<View style={styles.field}>
<Text style={styles.label}>Description</Text>
<Text style={styles.value}>
{description || "No description provided"}
</Text>
</View>

<View style={styles.row}>
<View style={styles.fieldHalf}>
<Text style={styles.label}>Dress Code</Text>
<Text style={styles.value}>{dressCode || "—"}</Text>
</View>
<View style={styles.fieldHalf}>
<Text style={styles.label}>Age Restriction</Text>
<Text style={styles.value}>{ageRestriction || "None"}</Text>
</View>
</View>

<TouchableOpacity
style={[styles.guestButton, isSubmitting && { opacity: 0.4 }]}
disabled={isSubmitting}
onPress={() => setShowGuests(!showGuests)}
>
<Text style={styles.guestButtonText}>
{showGuests ? "Hide" : "View"} Guest List ({guests.length})
</Text>
</TouchableOpacity>

{showGuests && (
<View style={{ marginTop: 10 }}>
{guests.length === 0 ? (
<Text style={styles.empty}>No guests added.</Text>
) : (
guests.map((guest) => (
<Text key={guest.id} style={styles.value}>
👤 {guest.name || "Unnamed"} — {guest.phone || "No Contact"}
</Text>
))
)}
</View>
)}
</ScrollView>

<View style={styles.buttonContainer}>
<LinearGradient colors={["#a944ff", "#ff3cbb"]} style={styles.gradientBorder}>
<TouchableOpacity
style={[styles.eventStyleButton, isSubmitting && { opacity: 0.4 }]}
disabled={isSubmitting}
onPress={() => handleSubmitOrSave("save")}
>
{isSubmitting ? (
<ActivityIndicator color="#fff" />
) : (
<Text style={styles.eventStyleButtonText}>Save</Text>
)}
</TouchableOpacity>
</LinearGradient>

<LinearGradient colors={["#c522a7cd", "#9710b9ff"]} style={styles.gradientBorder}>
<TouchableOpacity
style={[styles.eventStyleButton, isSubmitting && { opacity: 0.4 }]}
disabled={isSubmitting}
onPress={() => handleSubmitOrSave("submit")}
>
{isSubmitting ? (
<ActivityIndicator color="#fff" />
) : (
<Text style={styles.eventStyleButtonText}>Submit</Text>
)}
</TouchableOpacity>
</LinearGradient>
</View>

<TouchableOpacity
disabled={isSubmitting}
style={{ opacity: isSubmitting ? 0.4 : 1 }}
onPress={() => navigation.goBack()}
>
<Text style={styles.back}>← Back</Text>
</TouchableOpacity>
</LinearGradient>
</LinearGradient>

<Modal transparent visible={showPopup} animationType="fade">
<View style={{
flex: 1, justifyContent: "center", alignItems: "center",
backgroundColor: "rgba(0,0,0,0.4)"
}}>
<LinearGradient
colors={["#6a0dad", "#9b30ff"]}
style={{
width: "80%", borderRadius: 28, padding: 24, alignItems: "center"
}}
>
<Text style={{ color: "#fff", fontSize: 16, textAlign: "center", marginBottom: 20 }}>
{popupText}
</Text>
<TouchableOpacity
style={{
backgroundColor: "#fff",
paddingVertical: 10,
paddingHorizontal: 24,
borderRadius: 24
}}
onPress={() => {
setShowPopup(false);
redirectToCard();
}}
>
<Text style={{ color: "#6a0dad", fontWeight: "600", fontSize: 16 }}>OK</Text>
</TouchableOpacity>
</LinearGradient>
</View>
</Modal>
</>
);
}

const styles = StyleSheet.create({
fullScreen: { flex: 1, alignItems: "center", justifyContent: "center" },
bgDiamond: {
position: "absolute",
top: "40%",
left: "50%",
width: "260%",
height: "260%",
opacity: 0.15,
transform: [{ translateX: -130 }, { translateY: -130 }],
resizeMode: "contain",
},
topLeftDiamond: {
position: "absolute",
top: 20,
left: 20,
width: 40,
height: 40,
opacity: 0.8,
resizeMode: "contain",
},
topRightDiamond: {
position: "absolute",
top: 20,
right: 20,
width: 40,
height: 40,
opacity: 0.8,
resizeMode: "contain",
},
logo: {
width: 90,
height: 40,
resizeMode: "contain",
alignSelf: "center",
marginTop: 60,
marginBottom: 20,
},
card: {
width: "94%",
height: "78%",
borderRadius: 32,
paddingVertical: 24,
paddingHorizontal: 26,
borderWidth: 1,
borderColor: "rgba(255,255,255,0.15)",
},
formScroll: { flex: 1, width: "100%" },
formScrollContent: { paddingBottom: 40 },
field: { marginBottom: 16 },
row: { flexDirection: "row", justifyContent: "space-between", gap: 16, marginBottom: 16 },
fieldHalf: { flex: 1 },
label: { fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 6 },
value: {
fontSize: 15,
color: "#f9fafb",
backgroundColor: "rgba(255,255,255,0.1)",
borderRadius: 14,
paddingVertical: 12,
paddingHorizontal: 16,
},
link: { color: "#fff", textDecorationLine: "underline", marginTop: 10 },
empty: { color: "#fff", fontStyle: "italic", fontSize: 14, marginTop: 8 },
guestButton: {
alignSelf: "center",
marginTop: 20,
backgroundColor: "#000",
borderRadius: 20,
paddingVertical: 10,
paddingHorizontal: 24,
borderWidth: 1,
borderColor: "rgba(255,255,255,0.25)",
},
guestButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
buttonContainer: { flexDirection: "row", justifyContent: "space-evenly", marginTop: 20 },
gradientBorder: { borderRadius: 30, padding: 2 },
eventStyleButton: {
backgroundColor: "#000",
borderRadius: 24,
paddingVertical: 10,
paddingHorizontal: 24,
alignItems: "center",
},
eventStyleButtonText: { fontSize: 16, fontWeight: "600", color: "#fff" },
back: { fontSize: 16, textAlign: "center", marginTop: 10, color: "#fff" },
});
