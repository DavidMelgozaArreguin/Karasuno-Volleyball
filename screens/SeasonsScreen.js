
import React from 'react';

import {
    View,
    Text,
    FlatList,
    Pressable,
    StyleSheet,
} from 'react-native';

export default function SeasonsScreen({ route, navigation }) {
    const { league, country, flow = 'leagues' } = route.params;

    const seasons = league.seasons || [];

    const renderSeason = ({ item }) => (
        <Pressable
            style={styles.seasonCard}
            onPress={() => navigation.navigate('Teams', {
                league: league,
                country: country,
                season: item,
                flow: flow,
            })}
        >
            <Text style={styles.seasonNumber}>{item}</Text>
            <Text style={styles.seasonDescription}>
                VIEW TEAMS AND MATCHES
            </Text>
            <Text style={styles.seasonArrow}>›</Text>
        </Pressable>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.orangeText}>COMPETITION</Text>
                <Text style={styles.title}>{league.name}</Text>
                <Text style={styles.description}>
                    {country} · Select a season.
                </Text>
            </View>

            <Text style={styles.sectionTitle}>AVAILABLE SEASONS</Text>

            <FlatList
                data={seasons}
                keyExtractor={(item) => String(item.season)}
                renderItem={({ item }) => renderSeason({
                    item: item.season,
                })}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        No seasons available for this league.
                    </Text>
                }
            />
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
        marginBottom: 32,
        paddingBottom: 23,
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

    seasonCard: {
        backgroundColor: '#171B21',
        paddingHorizontal: 23,
        paddingVertical: 23,
        borderRadius: 12,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#292F37',
        borderLeftWidth: 4,
        borderLeftColor: '#FF7900',
    },

    seasonNumber: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: '900',
        letterSpacing: 1,
    },

    seasonDescription: {
        color: '#9299A3',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1.5,
        marginTop: 9,
    },

    seasonArrow: {
        position: 'absolute',
        right: 21,
        top: 20,
        color: '#FF7900',
        fontSize: 28,
        fontWeight: '400',
    },

    emptyText: {
        color: '#858D98',
        textAlign: 'center',
        marginTop: 30,
        fontSize: 13,
    },
});

