import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { API_BASE_URL } from '../config/api';
export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `${API_BASE_URL}/login.php`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Login failed.');
      }

      await AsyncStorage.setItem('token', data.token);
      await AsyncStorage.setItem('user', JSON.stringify(data.user));

      onLogin();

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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor="#111111" />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>KARASUNO</Text>
          <View style={styles.orangeLine} />
          <Text style={styles.subtitle}>VOLLEYBALL CLUB</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.heading}>WELCOME BACK</Text>
          <Text style={styles.description}>
            Sign in to continue.
          </Text>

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
            placeholder="Enter your password"
            placeholderTextColor="#777777"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {error !== '' && (
            <Text
              style={{
                color: '#FF5555',
                marginBottom: 15,
                textAlign: 'center',
              }}
            >
              {error}
            </Text>
          )}

          <Pressable
            style={styles.loginButton}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.loginButtonText}>
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </Text>
          </Pressable>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              Don't have an account?
            </Text>

            <Pressable
              onPress={() => navigation.navigate('Register')}
            >
              <Text style={styles.registerLink}> Register</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footer}>
          FLY HIGH. PLAY HARD.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 55,
  },
  logo: {
    color: '#FF7900',
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 4,
  },
  orangeLine: {
    width: 65,
    height: 4,
    backgroundColor: '#FF7900',
    marginVertical: 10,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    letterSpacing: 5,
  },
  form: {
    width: '100%',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    marginBottom: 8,
  },
  description: {
    color: '#999999',
    fontSize: 14,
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
  loginButton: {
    backgroundColor: '#FF7900',
    padding: 17,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonText: {
    color: '#111111',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  registerText: {
    color: '#999999',
  },
  registerLink: {
    color: '#FF7900',
    fontWeight: '700',
  },
  footer: {
    color: '#555555',
    textAlign: 'center',
    marginTop: 55,
    fontSize: 11,
    letterSpacing: 4,
  },
});