import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';

export default function DetailScreen({ route }) {
  const { item } = route.params || {};
  if (!item) return <View style={styles.container}><Text>No item provided</Text></View>;

  return (
    <View style={styles.container}>
      <Header title={item.title || item.name} />
      <View style={styles.card}>
        <Text style={styles.body}>{item.description || JSON.stringify(item, null, 2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  card: { margin: 12, padding: 14, backgroundColor: '#fff', borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  body: { color: '#333' },
});
