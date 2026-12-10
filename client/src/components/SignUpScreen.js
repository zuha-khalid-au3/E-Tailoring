import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { register } from '../services/api';

export default function SignUpScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = async () => {
    try {
      await register(email, password);
      navigation.navigate('SelectGender');
    } catch (error) {
      Alert.alert('Sign up failed', error.response?.data?.error || 'Start the API and try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your fit profile</Text>
      <Text style={styles.subtitle}>Use at least 6 characters for your password.</Text>
      <TextInput autoCapitalize="none" keyboardType="email-address" placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={styles.input} />
      <TouchableOpacity style={styles.button} onPress={handleSignUp}><Text style={styles.buttonText}>Create account</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.link}>Already have an account? Sign in</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 30, fontWeight: '700', marginBottom: 8 },
  subtitle: { color: '#666', marginBottom: 24 },
  input: { backgroundColor: '#f2f2f7', borderRadius: 10, padding: 15, marginBottom: 14 },
  button: { backgroundColor: '#8B5CF6', borderRadius: 10, padding: 16, alignItems: 'center', marginBottom: 18 },
  buttonText: { color: '#fff', fontWeight: '700' },
  link: { color: '#6d28d9', textAlign: 'center' },
});
