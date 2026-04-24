import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const HomeScreen = ({ user, onStart, onGoSignin, onGoSignup, onLogout }) => {
  const signedIn = Boolean(user?.user_id);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.logoWrap}>
          <Text style={styles.logoSmall}>Powered by</Text>
          <Text style={styles.logo}>LUCID ENGINE AI</Text>
        </View>
        <Pressable style={styles.signInBtn} onPress={signedIn ? onLogout : onGoSignup}>
          <Text style={styles.signInText}>{signedIn ? "Logout" : "Sign In"}</Text>
        </Pressable>
      </View>

      <View style={styles.hero}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>BIG{"\n"}WIN</Text>
        </View>
        <Text style={styles.title}>The Big Skill Challenge</Text>
        <Text style={styles.subtitle}>Answer the prompt · Win the prize · Pure skill</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?auto=format&fit=crop&w=900&q=80" }}
          style={styles.bannerImage}
        />
        <Text style={styles.cardLabel}>NEXT COMPETITION</Text>
        <Text style={styles.cardTitle}>Luxury Caravan</Text>
        <Text style={styles.cardPrice}>Value ~ $120,000</Text>
      </View>

      <Pressable style={styles.cta} onPress={signedIn ? onStart : onGoSignup}>
        <Text style={styles.ctaText}>{signedIn ? "ENTER NOW — $2.99" : "REGISTER TO ENTER"}</Text>
      </Pressable>

      <Text style={styles.finePrint}>$2.99 per entry · Max 10 entries · Skill-based</Text>

      <View style={styles.stepsBox}>
        <Text style={styles.stepsTitle}>How It Works</Text>
        <View style={styles.step}>
          <Text style={styles.stepNum}>1</Text>
          <View>
            <Text style={styles.stepHead}>Register & Verify</Text>
            <Text style={styles.stepBody}>Create account, sign in, and verify your OTP by email.</Text>
          </View>
        </View>
        <View style={styles.step}>
          <Text style={styles.stepNum}>2</Text>
          <View>
            <Text style={styles.stepHead}>Complete the Quiz</Text>
            <Text style={styles.stepBody}>Answer 10 general knowledge questions.</Text>
          </View>
        </View>
        <View style={styles.step}>
          <Text style={styles.stepNum}>3</Text>
          <View>
            <Text style={styles.stepHead}>Submit 25 Words & Pay</Text>
            <Text style={styles.stepBody}>Add your exact 25-word entry, complete payment, and get AI scoring.</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#021742",
  },
  content: {
    padding: 16,
    gap: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoWrap: {
    borderWidth: 1,
    borderColor: "#1d4f9f",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#041e52",
  },
  logoSmall: { fontSize: 10, color: "#9ac8ff" },
  logo: { fontSize: 12, color: "#fff", fontWeight: "700" },
  signInBtn: {
    borderWidth: 1,
    borderColor: "#4b6ea8",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#0a2c68",
  },
  signInText: { color: "#fff", fontWeight: "700" },
  hero: {
    alignItems: "center",
    marginTop: 12,
  },
  badge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#f8a10e",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  badgeText: {
    fontSize: 38,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#111",
    textAlign: "center",
    lineHeight: 38,
  },
  title: {
    fontSize: 38,
    fontWeight: "800",
    color: "#fff",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#8fc8ff",
    textAlign: "center",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#0d2a60",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2c4d8f",
    overflow: "hidden",
  },
  bannerImage: {
    width: "100%",
    height: 180,
  },
  cardLabel: {
    color: "#c9d9ff",
    letterSpacing: 1,
    fontSize: 12,
    marginTop: 10,
    marginHorizontal: 12,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
    marginHorizontal: 12,
    marginBottom: 2,
  },
  cardPrice: {
    color: "#ffc259",
    fontSize: 24,
    fontWeight: "800",
    marginHorizontal: 12,
    marginBottom: 12,
  },
  cta: {
    backgroundColor: "#05a0ff",
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: "center",
  },
  ctaText: { color: "#fff", fontSize: 22, fontWeight: "900" },
  finePrint: {
    color: "#7db4f7",
    textAlign: "center",
    fontSize: 14,
  },
  stepsBox: {
    marginTop: 4,
    backgroundColor: "#07255b",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#244886",
    padding: 14,
    gap: 10,
  },
  stepsTitle: { fontSize: 26, color: "#fff", fontWeight: "800" },
  step: { flexDirection: "row", gap: 10 },
  stepNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#0ea1ff",
    textAlign: "center",
    lineHeight: 26,
    color: "#fff",
    fontWeight: "800",
    marginTop: 2,
  },
  stepHead: { color: "#fff", fontWeight: "800", fontSize: 18 },
  stepBody: { color: "#b9ceef", fontSize: 16, maxWidth: 440 },
});

export default HomeScreen;
