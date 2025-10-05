import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import CVScreen from '../screens/CVScreen';
import JobsScreen from '../screens/JobsScreen';
import TrackerScreen from '../screens/TrackerScreen';
import AnalysisScreen from '../screens/AnalysisScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#8E8E93',
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#E5E5EA',
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarLabel: 'Home',
            title: 'Job Hunt Assistant',
          }}
        />
        <Tab.Screen
          name="CV"
          component={CVScreen}
          options={{
            tabBarLabel: 'CVs',
            title: 'My CVs',
          }}
        />
        <Tab.Screen
          name="Jobs"
          component={JobsScreen}
          options={{
            tabBarLabel: 'Jobs',
            title: 'Job Listings',
          }}
        />
        <Tab.Screen
          name="Tracker"
          component={TrackerScreen}
          options={{
            tabBarLabel: 'Tracker',
            title: 'Application Tracker',
          }}
        />
        <Tab.Screen
          name="Analysis"
          component={AnalysisScreen}
          options={{
            tabBarLabel: 'Analysis',
            title: 'CV-Job Match',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
