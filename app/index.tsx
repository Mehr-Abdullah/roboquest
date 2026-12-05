import { Link } from "expo-router";
import { View, Text, Pressable, StyleSheet } from "react-native";

const MISSIONS = [
  { id: "line-follower", title: "Line Follower Launch" },
  { id: "esp32-drone", title: "ESP32 Drone First Flight" },
  { id: "sensor-scout", title: "Sensor Scout Hunt" },
];

export default function Home() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.brand}>RoboQuest</Text>
      <Text style={styles.sub}>Missions for makers · GetRoboticsKit</Text>
      {MISSIONS.map((m) => (
        <Link key={m.id} href={`/mission/${m.id}`} asChild>
          <Pressable style={styles.card}>
            <Text style={styles.cardTitle}>{m.title}</Text>
            <Text style={styles.cardHint}>Start mission →</Text>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: "#0C1A24", padding: 24, gap: 12 },
  brand: { color: "#F5A524", fontSize: 32, fontWeight: "800", marginTop: 24 },
  sub: { color: "#9aa7b2", marginBottom: 16 },
  card: {
    backgroundColor: "#132735",
    borderColor: "#243846",
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  cardTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  cardHint: { color: "#F5A524", marginTop: 6 },
});