import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function GameOverOverlay({ visible, score, onRestart }) {
  if (!visible) return null;
  return (
    <View style={styles.overlay}>
      <View style={styles.box}>
        <Text style={styles.title}>Juego terminado</Text>
        <Text style={styles.score}>Puntos: {score}</Text>
        <TouchableOpacity style={styles.btn} onPress={onRestart}>
          <Text style={styles.btnText}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center'
  },
  box: { backgroundColor: 'white', padding: 24, borderRadius: 10, alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  score: { fontSize: 18, marginBottom: 12 },
  btn: { backgroundColor: '#3478f6', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 8 },
  btnText: { color: 'white', fontWeight: '700' }
});
