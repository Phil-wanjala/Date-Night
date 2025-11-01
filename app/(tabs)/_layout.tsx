import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import home from './Home';
import Profile from './Profile';
import Search from './Search';


const Tab = createBottomTabNavigator();

const TabLayout = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: 'red',
        tabBarInactiveTintColor: 'black',
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: 'absolute',
          borderRadius: 0,
          height: 60,
          elevation: 5,
          backgroundColor: 'white',
        },
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 30,
        },
        tabBarLabelStyle: {
          marginBottom: 10,
          fontWeight: 'bold',
          fontSize: 18,
        },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}>
      <Tab.Screen name="Home" component={home}
        options={{
          headerShown: false,
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 30,
          },
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" color={color} size={size} />
          )
        }} />
      <Tab.Screen name="Search" component={Search}
        options={{
          headerShown: false,
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 30,
          }, tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="magnify" color={color} size={size} />
          )
        }} />
      <Tab.Screen name="Profile" component={Profile} options={{
        headerShown: false,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 30,
        }, tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="account" color={color} size={size} />
        )
      }} />
    </Tab.Navigator>
  )
}
export default TabLayout;