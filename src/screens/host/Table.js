import { Ionicons } from "@expo/vector-icons";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useHostForm } from "../../store/hostFormStore";

export default function Table() {
  const { guests } = useHostForm();

  if (!guests || guests.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No guests have been added yet.</Text>
      </View>
    );
  }

  const total = guests.length;
  const arrived = guests.filter((g) => g.scanned).length;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Guests Arrived: {arrived} / {total}
      </Text>

      <FlatList
        data={guests}
        keyExtractor={(item, idx) => idx.toString()}
        renderItem={({ item, index }) => (
          <View
            style={[
              styles.row,
              item.scanned ? styles.rowScanned : styles.rowPending,
            ]}
          >
            <Text style={styles.cell}>{index + 1}</Text>
            <Text
              style={[
                styles.cell,
                item.scanned ? styles.lineThrough : styles.normalText,
              ]}
            >
              <Ionicons name="person" size={16} color="#f472b6" />{" "}
              {item.name || "Unknown"}
            </Text>
            <Text style={styles.cell}>
              <Ionicons name="call" size={16} color="#a855f7" />{" "}
              {item.phone || "N/A"}
            </Text>
            <Text style={styles.cell}>
              {item.scanned ? (
                <Ionicons name="checkmark-circle" size={18} color="lime" />
              ) : (
                "Pending"
              )}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 10,
    backgroundColor: "#111827",
  },
  header: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
    textAlign: "center",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
  },
  rowPending: {
    backgroundColor: "rgba(55,65,81,0.6)",
  },
  rowScanned: {
    backgroundColor: "rgba(22,163,74,0.3)",
  },
  cell: {
    flex: 1,
    color: "white",
    fontSize: 14,
  },
  lineThrough: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  normalText: {
    color: "white",
  },
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111827",
  },
  emptyText: {
    color: "gray",
    fontSize: 16,
  },
});
