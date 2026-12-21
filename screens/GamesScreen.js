
import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config/api';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function GamesScreen({ route }) {
  const { league, country, season, flow = 'teams' } = route.params;
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `${API_BASE_URL}/games.php?league=${league.id}&season=${season}`
        );

        const data = await response.json();

        if (!response.ok || data.errors?.length > 0) {
          throw new Error(
            JSON.stringify(data.errors || data.message || data)
          );
        }

        setGames(data.response || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, [league.id, season]);

  const renderGame = ({ item }) => (
    <View style={styles.gameCard}>

      <Text style={styles.gameDate}>
        {new Date(item.date).toLocaleDateString()}
      </Text>

      <View style={styles.matchRow}>
        <Text style={styles.teamName}>
          {item.teams.home.name}
        </Text>

        <Text style={styles.score}>
          {item.scores.home ?? '-'}
        </Text>
      </View>

      <View style={styles.matchRow}>
        <Text style={styles.teamName}>
          {item.teams.away.name}
        </Text>

        <Text style={styles.score}>
          {item.scores.away ?? '-'}
        </Text>
      </View>

      <Text style={styles.status}>
        {item.status.long}
      </Text>

    </View>
  );

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.orangeText}>MATCH CENTER</Text>

        <Text style={styles.title}>Games</Text>

        <Text style={styles.description}>
          {league.name} · {country} · {season}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        MATCH SCHEDULE
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#FF7900" />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : (
        <FlatList
          data={games}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderGame}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No games available for this season.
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
    marginBottom: 30,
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
    fontSize: 32,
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

  sectionTitle: {
    color: '#FF7900',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2.5,
    marginBottom: 18,
  },

  list: {
    paddingBottom: 30,
  },

  gameCard: {
    backgroundColor: '#171B21',
    paddingHorizontal: 19,
    paddingVertical: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#292F37',
    borderLeftWidth: 4,
    borderLeftColor: '#FF7900',
  },

  gameDate: {
    color: '#FF7900',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 17,
  },

  matchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  teamName: {
    color: '#F5F5F5',
    fontSize: 14,
    fontWeight: '800',
    flex: 1,
  },

  score: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    marginLeft: 14,
    minWidth: 28,
    textAlign: 'right',
  },

  status: {
    color: '#9299A3',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 7,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },

  errorText: {
    color: '#FF5555',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 13,
  },

  emptyText: {
    color: '#858D98',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 13,
  },
});
