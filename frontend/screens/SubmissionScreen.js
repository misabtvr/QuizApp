import React from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

const countWords = (text) => text.trim().split(/\s+/).filter(Boolean).length;

const SubmissionScreen = ({ prompt, value, onChange, onSubmit }) => {
  const words = countWords(value);
  const valid = words === 25;

  const handleProceed = () => {
    if (!valid) {
      Alert.alert("Validation Error", "Creative response must be exactly 25 words.");
      return;
    }
    onSubmit();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Creative Submission</Text>
      <Text style={styles.prompt}>{prompt}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder="Write exactly 25 words"
        multiline
        contextMenuHidden
      />
      <Text style={[styles.counter, { color: valid ? "green" : "red" }]}>{`Word count: ${words}/25`}</Text>
      <Button title="Submit & Go to Payment" onPress={handleProceed} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  header: { fontSize: 22, fontWeight: "bold" },
  prompt: { fontSize: 16, color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    minHeight: 140,
    textAlignVertical: "top",
    padding: 12,
    backgroundColor: "#fff",
  },
  counter: { fontSize: 15, fontWeight: "600" },
});

export default SubmissionScreen;
