import { useLocalSearchParams, Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

export default function Mission() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>MISSION</Text>
      <Text style={styles.title}>{id}</Text>
      <Text style={styles.body}>
        Complete this quest with your GetRoboticsKit parts. AR steps come next —
        for now, open the shop if you need components.
      </Text>
      <Link href="https://getroboticskit.com/shop/kits" style={styles.link}>
        Browse kits →
      </Link>
      <Link href="/" style={styles.back}>
        ← All missions
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: "#0C1A24", padding: 24 },
  label: { color: "#F5A524", letterSpacing: 2, fontSize: 12, marginTop: 16 },
  title: { color: "#fff", fontSize: 26, fontWeight: "800", marginVertical: 8 },
  body: { color: "#9aa7b2", lineHeight: 22, marginBottom: 20 },
  link: { color: "#F5A524", fontSize: 16, marginBottom: 16 },
  back: { color: "#9aa7b2" },
});