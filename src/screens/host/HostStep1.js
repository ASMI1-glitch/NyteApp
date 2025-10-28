import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useHostForm } from "../../store/hostFormStore";

const glass = "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896741/orsxanjncjnrwo4zgdnv.png";
const bghost = "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896736/odnwjxmq3rhllhkflhth.jpg";
const logo1 = "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896746/ntzufiel21bocblwqkrs.png";

export default function HostStep1() {
  const navigation = useNavigation();
  const { hostName, hostContact, setField } = useHostForm();

  const handleNext = () => {
    navigation.navigate("HostStep2");
  };

  return (
    <ImageBackground source={{ uri: bghost }} style={styles.background}>
      <Image source={{ uri: logo1 }} style={styles.logoLeft} />

      <View style={styles.centerWrapper}>
        <View style={styles.card}>
          <View style={styles.cardInner}>
            <Image source={{ uri: glass }} style={styles.glassIcon} />
            <Text style={styles.title}>Host Details</Text>

            {/* Host Name */}
            <Text style={styles.label}>Host Name</Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <TextInput
                style={styles.input}
                placeholder="John Doe"
                placeholderTextColor="#ccc"
                value={hostName}
                onChangeText={(text) => setField("hostName", text)}
              />
            </View>

            {/* Host Contact */}
            <Text style={styles.label}>Host Contact</Text>
            <View style={styles.inputWrapper}>
              <LinearGradient
                colors={["#ff3cbb", "#a944ff"]}
                start={[0, 0]}
                end={[1, 0]}
                style={styles.gradientUnderline}
              />
              <TextInput
                style={styles.input}
                placeholder="+91 9876543210"
                placeholderTextColor="#ccc"
                value={hostContact}
                onChangeText={(text) => setField("hostContact", text)}
                keyboardType="phone-pad"
              />
            </View>

            {/* Next Button with gradient border only */}
            <LinearGradient
              colors={["#ff3cbb", "#a944ff"]}
              start={[0, 0]}
              end={[1, 0]}
              style={styles.gradientButtonBorder}
            >
              <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>Next </Text>
              </TouchableOpacity>
            </LinearGradient>

            {/* Already hosted link */}
            <TouchableOpacity onPress={() => navigation.navigate("LoginHostPage")}>
              <Text style={styles.link}>Already hosted? Log in here</Text>
            </TouchableOpacity>

            {/* Back Button */}
            <TouchableOpacity style={styles.backArrow} onPress={() => navigation.goBack()}>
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
  centerWrapper: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 16 },
  card: { width: "90%", maxWidth: 320, borderRadius: 20, overflow: "hidden" },
  cardInner: { 
    backgroundColor: "rgba(255,255,255,0.08)", 
    borderRadius: 20, 
    padding: 20, 
    alignItems: "center" 
  },
  glassIcon: { 
    width: 50, 
    height: 50, 
    resizeMode: "contain", 
    marginBottom: 4,   // tighter with title
    opacity: 0.9 
  },
  title: { 
    color: "#fff", 
    fontSize: 18, 
    fontWeight: "600", 
    marginBottom: 24,  // more gap before inputs
  },
  label: { 
    color: "#fff", 
    fontSize: 14, 
    fontWeight: "500", 
    marginBottom: 6, 
    textAlign: "center" 
  },
  inputWrapper: { 
    width: "100%", 
    marginBottom: 20,  // more spacing between inputs
    alignItems: "center" 
  },
  gradientUnderline: { 
    height: 2, 
    width: "80%", 
    borderRadius: 1, 
    position: "absolute", 
    bottom: 0 
  },
  input: { 
    width: "80%", 
    color: "#fff", 
    textAlign: "center", 
    paddingVertical: 6, 
    fontSize: 14 
  },
  gradientButtonBorder: { 
    borderRadius: 25, 
    padding: 2, 
    width: "40%", 
    marginTop: 28,    // separates button from inputs
    marginBottom: 8, 
  },
  button: { 
    backgroundColor: "#000", 
    borderRadius: 21, 
    paddingVertical: 10, 
    alignItems: "center" 
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "600", 
    fontSize: 14 
  },
  link: { 
    fontSize: 12, 
    color: "#fff", 
    textDecorationLine: "underline", 
    marginTop: 6 
  },
  backArrow: { marginTop: 10 },
  backText: { fontSize: 20, fontWeight: "bold", color: "rgba(255,255,255,0.8)" },
});
