import React from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Timer from './src/components/Timer';
import Stopwatch from './src/components/Stopwatch';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      <NavigationContainer theme={DarkTheme}>
        <Tab.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#1a1a1a',
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 0,
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
              fontSize: 24,
            },
            tabBarStyle: {
              backgroundColor: '#252525',
              borderTopWidth: 0,
              elevation: 0,
              height: 70,
              paddingBottom: 10,
              paddingTop: 10,
            },
            tabBarActiveTintColor: '#4a9eff',
            tabBarInactiveTintColor: '#888888',
            tabBarLabelStyle: {
              fontSize: 14,
              fontWeight: '600',
            },
            tabBarIconStyle: {
              display: 'none',
            },
          }}
        >
          <Tab.Screen
            name="타이머"
            component={Timer}
            options={{
              tabBarLabel: '타이머',
            }}
          />
          <Tab.Screen
            name="스톱워치"
            component={Stopwatch}
            options={{
              tabBarLabel: '스톱워치',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const DarkTheme = {
  dark: true,
  colors: {
    primary: '#4a9eff',
    background: '#1a1a1a',
    card: '#252525',
    text: '#ffffff',
    border: '#333333',
    notification: '#ff6b6b',
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
});
