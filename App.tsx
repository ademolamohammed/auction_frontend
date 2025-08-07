// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigation from './src/navigation/bottomNavigation';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Login from './src/screens/auth/login/Login';
import ItemDetailedView from './src/screens/home/itemDetailedView/ItemDetailedView';
import Profile from './src/screens/profile/Profile';
import ViewAll from './src/screens/viewAll/ViewAll';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Dashboard" component={BottomNavigation} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="ItemDetailedView" component={ItemDetailedView} />
          <Stack.Screen name="ViewAll" component={ViewAll} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;