// LogoHeader1.js
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const LogoHeader = ({ showTopLogo, isMuted, toggleMute }) => {
  return (
    <View style={[styles.header, showTopLogo && styles.showLogo]}>
      <Text style={styles.logo}>Your Logo</Text>
      <TouchableOpacity onPress={toggleMute} style={styles.muteButton}>
        <Text style={styles.muteText}>{isMuted ? "Unmute" : "Mute"}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    position: "absolute",
    top: 40,
    left: 20,
    right: 20,
    zIndex: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  showLogo: {
    // Optional animation or style when logo appears
  },
  logo: { fontSize: 20, color: "#fff", fontWeight: "bold" },
  muteButton: { padding: 10, backgroundColor: "#222", borderRadius: 5 },
  muteText: { color: "#fff" },
});

export default LogoHeader;
