import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

const QuizScreen = ({ questions, currentQuestionIndex, selectedOption, loading, onSelectOption, onNext }) => {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading questions...</Text>
      </View>
    );
  }

  const question = questions[currentQuestionIndex];
  if (!question) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>No question available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Qualification Quiz</Text>
      <Text style={styles.progress}>{`Question ${currentQuestionIndex + 1} of ${questions.length}`}</Text>
      <Text style={styles.questionText}>{question.text}</Text>

      {Object.entries(question.options || {}).map(([key, value]) => {
        const active = selectedOption === key;
        return (
          <Pressable key={key} style={[styles.optionBtn, active && styles.optionBtnActive]} onPress={() => onSelectOption(key)}>
            <Text style={styles.optionKey}>{key}</Text>
            <Text style={styles.optionText}>{value}</Text>
          </Pressable>
        );
      })}

      <Pressable style={[styles.nextBtn, !selectedOption && styles.nextBtnDisabled]} onPress={onNext} disabled={!selectedOption}>
        <Text style={styles.nextText}>Next Question</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#12085a", gap: 12 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 8 },
  title: { color: "#fff", fontSize: 22, fontWeight: "700" },
  header: { fontSize: 28, color: "#fff", fontWeight: "900" },
  progress: { color: "#d0c9ff", fontSize: 16 },
  questionText: { color: "#fff", fontSize: 30, lineHeight: 42, fontWeight: "800", marginBottom: 6 },
  optionBtn: {
    borderWidth: 1,
    borderColor: "#4c3ea0",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: "#2a1a86",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  optionBtnActive: { borderColor: "#ff9900", backgroundColor: "#3b248f" },
  optionKey: {
    width: 34,
    height: 34,
    borderRadius: 17,
    textAlign: "center",
    lineHeight: 34,
    backgroundColor: "#43379b",
    color: "#cfd3ff",
    fontWeight: "800",
  },
  optionText: { color: "#f5f4ff", fontSize: 22, flex: 1 },
  nextBtn: { backgroundColor: "#ff7900", borderRadius: 26, paddingVertical: 14, alignItems: "center", marginTop: 10 },
  nextBtnDisabled: { opacity: 0.45 },
  nextText: { color: "#fff", fontSize: 24, fontWeight: "800" },
});

export default QuizScreen;
