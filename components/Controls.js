import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Controls({ onUp, onDown, onLeft, onRight, onPause, isRunning }) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.empty} />
        <TouchableOpacity style={styles.button} onPress={onUp}>
          <Text style={styles.btnText}>▲</Text>
        </TouchableOpacity>
        <View style={styles.empty} />
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={onLeft}>
          <Text style={styles.btnText}>◀</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.pause]} onPress={onPause}>
          <Text style={styles.btnText}>{isRunning ? 'II' : '▶'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={onRight}>
          <Text style={styles.btnText}>▶</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <View style={styles.empty} />
        <TouchableOpacity style={styles.button} onPress={onDown}>
          <Text style={styles.btnText}>▼</Text>
        </TouchableOpacity>
        <View style={styles.empty} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 10 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  button: {
    width: 70,
    height: 50,
    margin: 6,
    borderRadius: 8,
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pause: { backgroundColor: '#555' },
  btnText: { color: 'white', fontSize: 20, fontWeight: '700' },
  empty: { width: 70, height: 50, margin: 6 }
});
