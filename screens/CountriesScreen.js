
import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/api';
import {
    View,
    Text,
    TextInput,
    FlatList,
    ActivityIndicator,
    StyleSheet,
    Pressable,
} from 'react-native';

export default function CountriesScreen({ navigation, route }) {
    const flow = route.params?.flow || 'countries';

    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await fetch(
                    `${API_BASE_URL}/countries.php`
                );

                const data = await response.json();

                if (!response.ok || (data.errors && Object.keys(data.errors).length > 0)) {
                    throw new Error('Could not load countries.');
                }

                if (!Array.isArray(data.response)) {
                    throw new Error('Invalid response from server.');
                }

                setCountries(data.response);

            } catch (error) {
                console.log('Countries error:', error);
                setError(
                    error.message === 'Network request failed'
                        ? 'Cannot connect to the server. Check your connection.'
                        : error.message
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCountries();
    }, []);

    const filteredCountries = countries.filter(country =>
        country.name.toLowerCase().includes(search.toLowerCase())
    );

    const renderCountry = ({ item }) => (
        <Pressable
            style={styles.countryCard}
            onPress={() => navigation.navigate('Leagues', {
                country: item.name,
                flow: flow,
            })}
        >
            <View style={styles.countryInfo}>
                <Text style={styles.countryName}>{item.name}</Text>
                <Text style={styles.countryCode}>
                    {item.code || 'NO CODE'}
                </Text>
            </View>

            <Text style={styles.countryArrow}>›</Text>
        </Pressable>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.orangeText}>VOLLEYBALL WORLD</Text>

                <Text style={styles.title}>
                    {flow === 'leagues'
                        ? 'SELECT COUNTRY'
                        : flow === 'teams'
                            ? 'FIND YOUR TEAMS'
                            : 'COUNTRIES'}
                </Text>

                <Text style={styles.description}>
                    {flow === 'leagues'
                        ? 'Choose a country to explore its leagues.'
                        : flow === 'teams'
                            ? 'Choose a country to find teams and matches.'
                            : 'Explore volleyball around the world.'}
                </Text>
            </View>

            <TextInput
                style={styles.searchInput}
                placeholder="Search countries..."
                placeholderTextColor="#777777"
                value={search}
                onChangeText={setSearch}
                autoCapitalize="none"
            />

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#FF7900" />
                    <Text style={styles.statusText}>
                        LOADING COUNTRIES...
                    </Text>
                </View>
            ) : error !== '' ? (
                <View style={styles.center}>
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            ) : (
                <FlatList
                    data={filteredCountries}
                    keyExtractor={(item, index) =>
                        item.id ? String(item.id) : `${item.name}-${index}`
                    }
                    renderItem={renderCountry}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>
                            No countries found.
                        </Text>
                    }
                    ListHeaderComponent={
                        <Text style={styles.resultsText}>
                            {filteredCountries.length} COUNTRIES FOUND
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

    searchInput: {
        backgroundColor: '#171B21',
        color: '#FFFFFF',
        paddingHorizontal: 17,
        paddingVertical: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#303640',
        marginBottom: 22,
        fontSize: 14,
    },

    list: {
        paddingBottom: 30,
    },

    resultsText: {
        color: '#FF7900',
        fontSize: 11,
        fontWeight: '900',
        letterSpacing: 2,
        marginBottom: 16,
    },

    countryCard: {
        backgroundColor: '#171B21',
        paddingHorizontal: 19,
        paddingVertical: 19,
        borderRadius: 11,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#292F37',
        borderLeftWidth: 4,
        borderLeftColor: '#FF7900',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    countryInfo: {
        flex: 1,
    },

    countryName: {
        color: '#F5F5F5',
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 0.2,
    },

    countryCode: {
        color: '#858D98',
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 1.5,
        marginTop: 6,
    },

    countryArrow: {
        color: '#FF7900',
        fontSize: 27,
        fontWeight: '400',
        marginLeft: 12,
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
