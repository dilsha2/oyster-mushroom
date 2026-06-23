import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { EnvironmentMonitor } from './src/screens/EnvironmentMonitor';
import { AlertsScreen } from './src/screens/AlertsScreen';
import { AlertDetails } from './src/screens/AlertDetails';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#FBFAF7' }
          }}
        >
          <Stack.Screen name="Monitor" component={EnvironmentMonitor} />
          <Stack.Screen name="Alerts" component={AlertsScreen} />
          <Stack.Screen name="AlertDetails" component={AlertDetails} />
          <Stack.Screen name="History" component={HistoryScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
