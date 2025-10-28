import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MenuBar() {
  const [open, setOpen] = useState(false);
  const navigation = useNavigation();

  const navItems = [
    { label: "Manifesto", screen: "Manifesto" }, // 👈 changed to Manifesto
    { label: "Events", screen: "Events" },
    { label: "Host", screen: "Host" },
    { label: "Login", screen: "Login" },
  ];

  return (
    <View style={styles.menuContainer}>
      <TouchableOpacity
        onPress={() => setOpen(!open)}
        style={styles.menuButton}
      >
        <Text style={styles.menuText}>{open ? "✕" : "☰"}</Text>
      </TouchableOpacity>

      {open && (
        <View style={styles.dropdown}>
          {navItems.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuItem}
              onPress={() => {
                setOpen(false);
                navigation.navigate(item.screen);
              }}
            >
              <Text style={styles.menuItemText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 50,
  },
  menuButton: {
    backgroundColor: "#4f121206",
    borderRadius: 8,
    padding: 8,
  },
  menuText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  dropdown: {
    marginTop: 10,
    backgroundColor: "black",
    borderRadius: 8,
    padding: 10,
  },
  menuItem: {
    paddingVertical: 8,
  },
  menuItemText: {
    color: "white",
    fontSize: 16,
  },
});
