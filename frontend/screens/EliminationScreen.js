import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const EliminationScreen = ({ onHome, onLogout }) => {
  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>X</Text>
      </View>
      <Text style={styles.title}>Incorrect Answer</Text>
      <Text style={styles.subtitle}>Your current attempt has ended. You are out of this competition round.</Text>
      <Pressable style={styles.homeBtn} onPress={onHome}>
        <Text style={styles.homeText}>Return to Competition Home</Text>
      </Pressable>
      <Pressable style={styles.logoutBtn} onPress={onLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#160a5e", padding: 24, justifyContent: "center", gap: 14 },
  badge: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: "#db1f35",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  badgeText: { color: "#fff", fontSize: 38, fontWeight: "900" },
  title: { color: "#ff7f8e", fontSize: 38, fontWeight: "900", textAlign: "center" },
  subtitle: { color: "#c8c1ff", textAlign: "center", fontSize: 18, lineHeight: 26 },
  homeBtn: { backgroundColor: "#ff7a00", borderRadius: 22, paddingVertical: 14, alignItems: "center", marginTop: 8 },
  homeText: { color: "#fff", fontWeight: "800", fontSize: 20 },
  logoutBtn: { borderWidth: 1, borderColor: "#7b68dd", borderRadius: 22, paddingVertical: 14, alignItems: "center" },
  logoutText: { color: "#ff9ea7", fontWeight: "700", fontSize: 20 },
});

export default EliminationScreen;
