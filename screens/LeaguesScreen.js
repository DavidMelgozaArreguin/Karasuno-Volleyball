
import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/api';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Pressable,
} from 'react-native';

export default function LeaguesScreen({ route, navigation }) {
  const { country, flow = 'leagues' } = route.params;

  const [leagues, setLeagues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeagues = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `${API_BASE_URL}/leagues.php?country=${encodeURIComponent(country)}`
        );

        const data = await response.json();

        if (!response.ok || (data.errors && Object.keys(data.errors).length > 0)) {
          throw new Error('Could not load leagues.');
        }

        if (!Array.isArray(data.response)) {
          throw new Error('Invalid response from server.');
        }

        setLeagues(data.response);

      } catch (error) {
        console.log('Leagues error:', error);

        setError(
          error.message === 'Network request failed'
            ? 'Cannot connect to the server. Check your connection.'
            : error.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLeagues();
  }, [country]);

  const renderLeague = ({ item }) => (
    <Pressable
      style={styles.leagueCard}
      onPress={() => navigation.navigate('Seasons', {
        league: item,
        country: country,
        flow: flow,
      })}
    >
      <Text style={styles.leagueName}>{item.name}</Text>

      <Text style={styles.leagueCountry}>
        {item.country?.name || country}
      </Text>

      <Text style={styles.leagueArrow}>›</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.orangeText}>VOLLEYBALL COMPETITIONS</Text>
        <Text style={styles.title}>LEAGUES</Text>
        <Text style={styles.description}>
          Competitions in {country}.
        </Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#FF7900" />
          <Text style={styles.statusText}>
            LOADING LEAGUES...
          </Text>
        </View>
      ) : error !== '' ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <FlatList
          data={leagues}
          keyExtractor={(item, index) =>
            String(item.id || index)
          }
          renderItem={renderLeague}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No leagues found for this country.
            </Text>
          }
        />
      )}
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D10',
    paddingHorizontal: 22,
    paddingTop: 12,
  },

  header: {
    marginTop: 20,
    marginBottom: 28,
    paddingBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#252A30',
  },

  orangeText: {
    color: '#FF7900',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 3,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -0.5,
    marginTop: 10,
  },

  description: {
    color: '#A5ABB4',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },

  list: {
    paddingBottom: 30,
  },

  leagueCard: {
    backgroundColor: '#171B21',
    paddingHorizontal: 20,
    paddingVertical: 22,
    paddingRight: 48,
    borderRadius: 11,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#292F37',
    borderLeftWidth: 4,
    borderLeftColor: '#FF7900',
  },

  leagueName: {
    color: '#F5F5F5',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0.2,
  },

  leagueCountry: {
    color: '#858D98',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },

  leagueArrow: {
    position: 'absolute',
    right: 19,
    top: '50%',
    marginTop: -17,
    color: '#FF7900',
    fontSize: 28,
    fontWeight: '400',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  statusText: {
    color: '#FF7900',
    marginTop: 15,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  errorText: {
    color: '#FF5555',
    textAlign: 'center',
    fontSize: 13,
  },

  emptyText: {
    color: '#858D98',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 13,
  },
});

