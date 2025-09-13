import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScoreBoard({ score }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Puntos: {score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 8 },
  text: { fontSize: 18, fontWeight: 'bold' }
});
