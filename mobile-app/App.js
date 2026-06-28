import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, MapPin, Rocket, User } from 'lucide-react-native';
import { View, Text, StyleSheet } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import BoostScreen from './screens/BoostScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// Placeholder for Search/Autour de moi screen
function AroundMeScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Autour de moi</Text>
      <Text>Découvrez les business à proximité (Libreville)</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            if (route.name === 'Accueil') return <Home color={color} size={size} />;
            if (route.name === 'Autour de moi') return <MapPin color={color} size={size} />;
            if (route.name === 'Booster') return <Rocket color={color} size={size} />;
            if (route.name === 'Profil') return <User color={color} size={size} />;
          },
          tabBarActiveTintColor: '#FF6600',
          tabBarInactiveTintColor: 'gray',
          headerTitleStyle: { fontWeight: 'bold' },
        })}
      >
        <Tab.Screen name="Accueil" component={HomeScreen} />
        <Tab.Screen name="Autour de moi" component={AroundMeScreen} />
        <Tab.Screen name="Booster" component={BoostScreen} />
        <Tab.Screen name="Profil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10
  }
});
