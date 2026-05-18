import React from 'react'
import { View, Text, SafeAreaView, StyleSheet } from 'react-native'

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>NovaMesh (Mobile)</Text>
      <Text style={styles.subtitle}>Agent marketplace — Expo skeleton</Text>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '600' },
  subtitle: { marginTop: 8, color: '#666' }
})
