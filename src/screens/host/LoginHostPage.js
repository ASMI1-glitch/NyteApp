import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { useState } from "react";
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

const BACKEND_URL = "https://nytewaitlist.onrender.com";

const glass =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const eventbg =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 =
"https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function LoginHostPage() {
const [partyId, setPartyId] = useState("");
const navigation = useNavigation();

const handleLogin = async () => {
if (!partyId.trim()) {
Alert.alert("Missing Info", "Please enter Party ID");
return;
}

try {
const res = await axios.get(`${BACKEND_URL}/api/parties/${partyId.trim()}`);
const party = res.data.party;
const guests = res.data.guests || [];

if (party) {
navigation.navigate("QRScanner", { party: { ...party, guests } });
} else {
Alert.alert("Not Found", "No party found with this Party ID.");
}
} catch (err) {
console.error("Login error:", err.response?.data || err.message);
Alert.alert("Error", err.response?.data?.message || "Server error");
}
};

return (
<ImageBackground source={{ uri: eventbg }} style={styles.bg}>
{/* Logo top-left */}
<Image source={{ uri: logo1 }} style={styles.logo} />

{/* Placeholder top-right (if you have a header/logo use here) */}
<View style={styles.topRight}>
<Text style={{ color: "white" }}>LogoHeader</Text>
</View>

{/* Card container */}
<View style={styles.card}>
{/* Glass icon */}
<Image source={{ uri: glass }} style={styles.glass} />

{/* Title */}
<Text style={styles.title}>Host Login</Text>

{/* Input */}
<View style={styles.inputWrapper}>
<Text style={styles.label}>Party ID</Text>
<TextInput
value={partyId}
onChangeText={setPartyId}
placeholder="Enter your Party ID"
placeholderTextColor="#ddd"
style={styles.input}
/>
<View style={styles.underline} />
</View>

{/* Login Button */}
<TouchableOpacity style={styles.nextBtnWrapper} onPress={handleLogin}>
<View style={styles.nextBtn}>
<Text style={styles.nextText}>Login →</Text>
</View>
</TouchableOpacity>

{/* Back arrow */}
<TouchableOpacity onPress={() => navigation.goBack()}>
<Text style={styles.backArrow}>←</Text>
</TouchableOpacity>
</View>
</ImageBackground>
);
}

const styles = StyleSheet.create({
bg: {
flex: 1,
resizeMode: "cover",
justifyContent: "center",
alignItems: "center",
},
logo: {
position: "absolute",
top: 30,
left: 20,
width: 60,
height: 60,
resizeMode: "contain",
},
topRight: {
position: "absolute",
top: 30,
right: 20,
},
card: {
width: "85%",
borderRadius: 20,
padding: 20,
alignItems: "center",
backgroundColor: "rgba(255,255,255,0.1)",
borderWidth: 1,
borderColor: "rgba(255,255,255,0.2)",
},
glass: {
width: 50,
height: 50,
resizeMode: "contain",
marginBottom: 10,
},
title: {
color: "white",
fontSize: 18,
fontWeight: "400",
marginBottom: 20,
},
inputWrapper: {
width: "100%",
alignItems: "center",
marginBottom: 20,
},
label: {
color: "white",
fontSize: 16,
marginBottom: 8,
},
input: {
width: "100%",
textAlign: "center",
color: "white",
paddingVertical: 8,
},
underline: {
height: 2,
width: "80%",
backgroundColor: "purple",
borderRadius: 4,
},
nextBtnWrapper: {
marginTop: 10,
borderRadius: 30,
padding: 2,
backgroundColor: "purple",
},
nextBtn: {
backgroundColor: "black",
borderRadius: 30,
paddingVertical: 10,
paddingHorizontal: 30,
},
nextText: {
color: "white",
fontWeight: "600",
},
backArrow: {
marginTop: 20,
fontSize: 24,
color: "white",
},
});
