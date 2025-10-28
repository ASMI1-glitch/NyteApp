// FinalCall.js
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const FinalCall = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Join the Experience</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 40, alignItems: "center", marginBottom: 80 },
  heading: { fontSize: 28, color: "#fff", fontWeight: "bold", marginBottom: 20 },
  button: { backgroundColor: "#E94560", padding: 15, borderRadius: 10 },
  buttonText: { color: "#fff", fontWeight: "bold" },
});

export default FinalCall;
