
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#FF6347',
        tabBarInactiveTintColor: '#64748B',

        headerTitleAlign: 'left',

        headerStyle: {
          backgroundColor: '#FFFFFF',
        },

        headerShadowVisible: false,

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
        },
      }}
    >
      {/* Play Game Tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Play Game',
          tabBarIcon: () => (
            <Ionicons
              name="game-controller"
              size={24}
              color="#FF6347"
            />
          ),
        }}
      />

      {/* Rules Tab */}
      <Tabs.Screen
        name="rules"
        options={{
          title: 'Rules',
          tabBarIcon: () => (
            <Ionicons
              name="information-circle"
              size={24}
              color="#64748B"
            />
          ),
        }}
      />
    </Tabs>
  );
}
