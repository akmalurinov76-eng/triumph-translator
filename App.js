import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import TranslateScreen from './src/screens/TranslateScreen';
import CameraScreen from './src/screens/CameraScreen';
import DictionaryScreen from './src/screens/DictionaryScreen';
import VoiceScreen from './src/screens/VoiceScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#534AB7',
          tabBarInactiveTintColor: '#888780',
          tabBarStyle: {
            borderTopWidth: 0.5,
            borderTopColor: '#E0E0E0',
            paddingBottom: 8,
            paddingTop: 6,
            height: 60,
          },
          tabBarIcon: ({ focused, color, size }) => {
            const icons = {
              Tarjima: focused ? 'language' : 'language-outline',
              Kamera: focused ? 'camera' : 'camera-outline',
              Lugat: focused ? 'book' : 'book-outline',
              Ovoz: focused ? 'mic' : 'mic-outline',
            };
            return <Ionicons name={icons[route.name]} size={22} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Tarjima" component={TranslateScreen} />
        <Tab.Screen name="Kamera" component={CameraScreen} />
        <Tab.Screen name="Lugat" component={DictionaryScreen} />
        <Tab.Screen name="Ovoz" component={VoiceScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
