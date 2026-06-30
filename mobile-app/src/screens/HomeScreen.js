import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { logout } from '../api';
import Header from '../components/Header';

export default function HomeScreen({ navigation }) {
  const handleLogout = async () => {
    await logout();
    navigation.replace('Login');
  };
  return (
    <View style={styles.container}>
      <Header title="Home" />
      <View style={styles.content}>
        <Button title="View Items" onPress={() => navigation.navigate('List')} />
        <View style={{ height: 12 }} />
        <Button title="Logout" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  content: { padding: 16, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 16 },
});
