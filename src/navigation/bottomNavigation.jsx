// BottomNavigation.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import  Icon  from 'react-native-vector-icons/FontAwesome';
import Home from '../screens/home/Home';
import AuctionDetails from '../screens/actionDetail/AuctionDetail';
import Checkout from '../screens/checkout/Checkout';
import Profile from '../screens/profile/Profile';

const Tab = createBottomTabNavigator();

function BottomNavigation() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={Home}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name= 'home'
              size={20} 
              color={focused ? '#007AFF' : '#8E8E93'}
            />
          ),
        }}
      />
      
      <Tab.Screen 
        name="Details" 
        component={AuctionDetails}
        options={{
          tabBarLabel: 'Auctions',
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name="gavel" 
              size={20} 
              color={focused ? '#007AFF' : '#8E8E93'}
            />
          ),
        }}
      />
      
      <Tab.Screen 
        name="Checkout" 
        component={Checkout}
        options={{
          tabBarLabel: 'Checkout',
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name='shopping-bag'
              size={20} 
              color={focused ? '#007AFF' : '#8E8E93'}
            />
          ),
        }}
      />
      
      <Tab.Screen 
        name="Profile" 
        component={Profile}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name="user" 
              size={20} 
              color={focused ? '#007AFF' : '#8E8E93'}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomNavigation;