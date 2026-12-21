import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import CountriesScreen from './screens/CountriesScreen';
import LeaguesScreen from './screens/LeaguesScreen';
import SeasonsScreen from './screens/SeasonsScreen';
import TeamsScreen from './screens/TeamsScreen';
import GamesScreen from './screens/GamesScreen';
import { API_BASE_URL } from './config/api';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const [authStatus, setAuthStatus] = useState('checking');

    useEffect(() => {
        const checkSession = async () => {
            try {
                const token = await AsyncStorage.getItem('token');

                if (!token) {
                    setAuthStatus('unauthenticated');
                    return;
                }

                const response = await fetch(
                    `${API_BASE_URL}/profile.php`,
                    {
                        method: 'GET',
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json',
                        },
                    }
                );

                const data = await response.json();

                if (response.ok && data.success) {
                    await AsyncStorage.setItem(
                        'user',
                        JSON.stringify(data.user)
                    );

                    setAuthStatus('authenticated');
                } else {
                    await AsyncStorage.removeItem('token');
                    await AsyncStorage.removeItem('user');

                    setAuthStatus('unauthenticated');
                }

            } catch (error) {
                console.log('Session verification error:', error);
                setAuthStatus('unauthenticated');
            }
        };

        checkSession();
    }, []);

    if (authStatus === 'checking') {
        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: '#111111',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <ActivityIndicator size="large" color="#FF7900" />
            </View>
        );
    }

    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: '#111111' },
                headerTintColor: '#FF7900',
                headerTitleStyle: { color: '#FFFFFF' },
                contentStyle: { backgroundColor: '#111111' }
            }}
        >

            {authStatus === 'authenticated' ? (

                <>
                    <Stack.Screen
                        name="Home"
                        options={{ title: 'Volley' }}
                    >
                        {props => (
                            <HomeScreen
                                {...props}
                                onLogout={() => setAuthStatus('unauthenticated')}
                            />
                        )}
                    </Stack.Screen>

                    <Stack.Screen
                        name="Countries"
                        component={CountriesScreen}
                        options={{ title: 'Countries' }}
                    />


                    <Stack.Screen
                        name="Leagues"
                        component={LeaguesScreen}
                        options={{ title: 'Leagues' }}
                    />

                    <Stack.Screen
                        name="Seasons"
                        component={SeasonsScreen}
                        options={{ title: 'Seasons' }}
                    />

                    <Stack.Screen
                        name="Teams"
                        component={TeamsScreen}
                        options={{ title: 'Teams' }}
                    />

                    <Stack.Screen
                        name="Games"
                        component={GamesScreen}
                        options={{ title: 'Games' }}
                    />
                </>

            ) : (

                <>
                    <Stack.Screen
                        name="Login"
                        options={{ title: 'Login Account' }}
                    >
                        {props => (
                            <LoginScreen
                                {...props}
                                onLogin={() => setAuthStatus('authenticated')}
                            />
                        )}
                    </Stack.Screen>

                    <Stack.Screen
                        name="Register"
                        component={RegisterScreen}
                        options={{ title: 'Create Account' }}
                    />
                </>

            )}

        </Stack.Navigator>
    );
}