import React, { useState } from "react";
import { Button, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const SignInScreen = ({ onSignin, onGoSignup, onForgotPassword }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <View style={styles.passwordRow}>
        <TextInput
          style={[styles.input, styles.passwordInput]}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
        />
        <Pressable style={styles.toggleBtn} onPress={() => setShowPassword((prev) => !prev)}>
          <Text style={styles.toggleText}>{showPassword ? "Hide" : "Show"}</Text>
        </Pressable>
      </View>
      <Button title="Sign In" onPress={() => onSignin({ email, password })} />
      <Text style={styles.link} onPress={onForgotPassword}>
        Forgot Password?
      </Text>
      <Text style={styles.link} onPress={onGoSignup}>
        New user? Create account
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, gap: 10 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, backgroundColor: "#fff" },
  passwordRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  passwordInput: { flex: 1 },
  toggleBtn: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8, backgroundColor: "#dde6f8" },
  toggleText: { color: "#1e4d9c", fontWeight: "700" },
  link: { color: "#1976d2", marginTop: 10 },
});

export default SignInScreen;
