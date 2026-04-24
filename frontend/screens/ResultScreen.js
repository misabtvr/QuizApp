import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const ResultScreen = ({ score, onRestart }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Evaluation Result</Text>
      <Text style={styles.item}>{`Relevance: ${score?.relevance ?? "-"}`}</Text>
      <Text style={styles.item}>{`Creativity: ${score?.creativity ?? "-"}`}</Text>
      <Text style={styles.item}>{`Clarity: ${score?.clarity ?? "-"}`}</Text>
      <Text style={styles.item}>{`Impact: ${score?.impact ?? "-"}`}</Text>
      <Text style={styles.total}>{`Total: ${score?.total ?? "-"}`}</Text>
      <Button title="Restart" onPress={onRestart} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, gap: 10 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 6 },
  item: { fontSize: 18 },
  total: { fontSize: 22, fontWeight: "bold", color: "#1976d2", marginBottom: 8 },
});

export default ResultScreen;
