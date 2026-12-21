
import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config/api';
import {
    View,
    Text,
    FlatList,
    Image,
    StyleSheet,
    ActivityIndicator,
    Pressable,
} from 'react-native';

export default function TeamsScreen({ route, navigation }) {
    const { league, country, season, flow = 'teams' } = route.params;

    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await fetch(
                    `${API_BASE_URL}/teams.php?league=${league.id}&season=${season}`
                );

                const data = await response.json();

                if (!response.ok || data.errors?.length > 0) {
                    throw new Error(
                        JSON.stringify(data.errors || data)
                    );
                }

                setTeams(data.response || []);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchTeams();
    }, [league.id, season]);

    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <Text style={styles.orangeText}>TEAM ROSTER</Text>

                <Text style={styles.title}>{league.name}</Text>

                <Text style={styles.description}>
                    {country} · Season {season}
                </Text>
            </View>

            <Pressable
                style={styles.gamesButton}
                onPress={() => navigation.navigate('Games', {
                    league,
                    country,
                    season,
                    flow,
                })}
            >
                <Text style={styles.gamesButtonText}>
                    VIEW MATCH SCHEDULE →
                </Text>
            </Pressable>

            <Text style={styles.sectionTitle}>
                PARTICIPATING TEAMS
            </Text>

            {loading ? (
                <ActivityIndicator size="large" color="#FF7900" />
            ) : error ? (
                <Text style={styles.errorText}>{error}</Text>
            ) : (
                <FlatList
                    data={teams}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({ item }) => (
                        <View style={styles.teamCard}>

                            {item.logo ? (
                                <Image
                                    source={{ uri: item.logo }}
                                    style={styles.logo}
                                />
                            ) : null}

                            <Text style={styles.teamName}>
                                {item.name}
                            </Text>

                        </View>
                    )}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>
                            No teams available for this season.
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
        marginBottom: 27,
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

    gamesButton: {
        backgroundColor: '#FF7900',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 11,
        alignItems: 'center',
        marginBottom: 30,
        elevation: 3,
    },

    gamesButtonText: {
        color: '#111419',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1.5,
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

    teamCard: {
        backgroundColor: '#171B21',
        paddingHorizontal: 18,
        paddingVertical: 17,
        borderRadius: 11,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#292F37',
        borderLeftWidth: 4,
        borderLeftColor: '#FF7900',
    },

    logo: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
        marginRight: 17,
    },

    teamName: {
        color: '#F5F5F5',
        fontSize: 15,
        fontWeight: '800',
        letterSpacing: 0.2,
        flex: 1,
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

