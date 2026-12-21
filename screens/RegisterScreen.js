
import React, { useState } from 'react';
import { API_BASE_URL } from '../config/api';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');


  const handleRegister = async () => {
    if (!username.trim() || !email.trim() || !password) {
      setError('Please complete all fields.');
      setSuccess('');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(
        `${API_BASE_URL}/register.php`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username.trim(),
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Registration failed.');
      }

      setSuccess('Account created successfully! You can now sign in.');

      setUsername('');
      setEmail('');
      setPassword('');

    } catch (error) {
      if (error.message === 'Network request failed') {
        setError('Cannot connect to the server. Check your connection.');
      } else {
        setError(error.message || 'Something went wrong.');
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.logo}>KARASUNO</Text>
      <Text style={styles.subtitle}>JOIN THE TEAM</Text>

      <View style={styles.form}>
        <Text style={styles.heading}>CREATE ACCOUNT</Text>

        <Text style={styles.label}>USERNAME</Text>
        <TextInput
          style={styles.input}
          placeholder="Choose a username"
          placeholderTextColor="#777777"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>EMAIL</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#777777"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>PASSWORD</Text>
        <TextInput
          style={styles.input}
          placeholder="Create a password"
          placeholderTextColor="#777777"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error !== '' && (
          <Text style={{ color: '#FF5555', marginBottom: 15 }}>
            {error}
          </Text>
        )}

        {success !== '' && (
          <Text style={{ color: '#4CAF50', marginBottom: 15 }}>
            {success}
          </Text>
        )}

        <Pressable
          style={styles.button}
          onPress={handleRegister}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate('Login')}
          style={styles.backButton}
        >
          <Text style={styles.backText}>Already registered? Sign in</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 30,
  },
  logo: {
    color: '#FF7900',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 4,
    textAlign: 'center',
  },
  subtitle: {
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 4,
    marginTop: 10,
    marginBottom: 50,
  },
  form: {
    width: '100%',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    marginBottom: 30,
  },
  label: {
    color: '#FF7900',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 9,
  },
  input: {
    backgroundColor: '#222222',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#333333',
  },
  button: {
    backgroundColor: '#FF7900',
    padding: 17,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#111111',
    fontWeight: '900',
    letterSpacing: 1,
  },
  backButton: {
    marginTop: 25,
    alignItems: 'center',
  },
  backText: {
    color: '#AAAAAA',
  },
});
