// Events.js
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const eventbg =
  "https://res.cloudinary.com/dm8utkqsb/image/upload/v1754896739/ct6eh70jbzkqy7hjea9k.jpg";

export default function Events() {
  const navigation = useNavigation();

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <ImageBackground
      source={{ uri: eventbg }}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Overlay */}
      <View style={styles.overlay} />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>COMING SOON</Text>

        {/* Gradient Border Button */}
        <LinearGradient
          colors={["#a944ff", "#ff3cbb"]}
          style={styles.gradientBorder}
        >
          <TouchableOpacity style={styles.button} onPress={handleGoBack}>
            <Text style={styles.buttonText}> Go Back</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 35,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
    letterSpacing: 2,
  },
  gradientBorder: {
    borderRadius: 30,
    padding: 2, // thickness of the gradient border
    marginTop: 20,
  },
  button: {
    backgroundColor: "#000",
    borderRadius: 24, // slightly smaller than gradientBorder radius
    paddingVertical: 10
    ,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
