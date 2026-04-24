import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const QuestionItem = ({ index, question, answer, onChangeAnswer }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{`Q${index + 1}. ${question}`}</Text>
      <TextInput
        style={styles.input}
        placeholder="Type your answer"
        value={answer}
        onChangeText={(text) => onChangeAnswer(index, text)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fafafa",
  },
});

export default QuestionItem;
