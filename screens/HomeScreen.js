
import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config/api';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function HomeScreen({ onLogout, navigation }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setLoading(true);
    setError('');

    try {
      const token = await AsyncStorage.getItem('token');

      if (!token) {
        throw new Error('No active session found.');
      }

      const response = await fetch(
        `${API_BASE_URL}/logout.php`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Logout failed.');
      }

      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');

      onLogout();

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
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>KARASUNO</Text>
        <Text style={styles.subtitle}>VOLLEYBALL CLUB</Text>
      </View>

      <View style={styles.welcome}>
        <Text style={styles.orangeText}>WELCOME TO THE COURT</Text>
        <Text style={styles.heading}>FLY HIGH.</Text>
        <Text style={styles.description}>
          Your volleyball world starts here.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EXPLORE</Text>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('Countries', {
            flow: 'countries',
          })}
        >
          <Text style={styles.cardNumber}>01</Text>
          <Text style={styles.cardTitle}>COUNTRIES</Text>
          <Text style={styles.cardDescription}>
            Discover volleyball around the world.
          </Text>
        </Pressable>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('Countries', {
            flow: 'leagues',
          })}
        >
          <Text style={styles.cardNumber}>02</Text>
          <Text style={styles.cardTitle}>LEAGUES</Text>
          <Text style={styles.cardDescription}>
            Explore competitions and tournaments.
          </Text>
        </Pressable>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('Countries', {
            flow: 'teams',
          })}
        >
          <Text style={styles.cardNumber}>03</Text>
          <Text style={styles.cardTitle}>TEAMS & MATCHES</Text>
          <Text style={styles.cardDescription}>
            Follow teams and their upcoming games.
          </Text>
        </Pressable>
      </View>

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
        style={styles.logoutButton}
        onPress={handleLogout}
        disabled={loading}
      >
        <Text style={styles.logoutText}>
          {loading ? 'SIGNING OUT...' : 'SIGN OUT'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D10',
  },

  header: {
    paddingHorizontal: 26,
    paddingTop: 30,
    paddingBottom: 24,
    backgroundColor: '#111419',
    borderBottomWidth: 1,
    borderBottomColor: '#252A30',
  },

  logo: {
    color: '#FF7900',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 4,
  },

  subtitle: {
    color: '#858B94',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 4,
    marginTop: 6,
  },

  welcome: {
    paddingHorizontal: 28,
    paddingVertical: 48,
    backgroundColor: '#15191F',
    borderBottomWidth: 1,
    borderBottomColor: '#292E35',
  },

  orangeText: {
    color: '#FF7900',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2.5,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 46,
    fontWeight: '900',
    letterSpacing: -1.5,
    marginTop: 14,
  },

  description: {
    color: '#A5ABB4',
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21,
  },

  section: {
    paddingHorizontal: 25,
    paddingTop: 32,
    paddingBottom: 20,
  },

  sectionTitle: {
    color: '#FF7900',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 3,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#171B21',
    paddingHorizontal: 22,
    paddingVertical: 23,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#292F37',
    borderLeftWidth: 4,
    borderLeftColor: '#FF7900',
  },

  cardNumber: {
    color: '#FF7900',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },

  cardTitle: {
    color: '#F5F5F5',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginTop: 10,
  },

  cardDescription: {
    color: '#9299A3',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7,
  },

  logoutButton: {
    marginHorizontal: 25,
    marginTop: 5,
    marginBottom: 35,
    paddingVertical: 16,
    backgroundColor: '#15191F',
    borderWidth: 1,
    borderColor: '#343A43',
    borderRadius: 10,
    alignItems: 'center',
  },

  logoutText: {
    color: '#B8BEC7',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },
});

