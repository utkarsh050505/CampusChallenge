import React from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { colors } from "../theme/tokens";
import { LoginScreen } from "../screens/LoginScreen";
import { DailyChallengeScreen } from "../screens/DailyChallengeScreen";
import { EventsScreen } from "../screens/EventsScreen";
import { LeaderboardScreen } from "../screens/LeaderboardScreen";
import { TasksScreen } from "../screens/TasksScreen";
import { ChallengeDetailScreen } from "../screens/ChallengeDetailScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
        tabBarStyle: {
          height: 64,
          paddingTop: 6,
          borderTopColor: colors.border,
          backgroundColor: "#ffffff"
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: "#7d8d84",
        tabBarIcon: ({ color, size }) => {
          const iconMap = {
            Home: "home",
            Tasks: "task-alt",
            Leaderboard: "leaderboard",
            Events: "event"
          };
          return <MaterialIcons name={iconMap[route.name]} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={DailyChallengeScreen} />
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Leaderboard" component={LeaderboardScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
    </Tab.Navigator>
  );
}

export function AppNavigator({ auth }) {
  const sharedScreenOptions = {
    headerStyle: { backgroundColor: colors.background },
    headerShadowVisible: false,
    contentStyle: { backgroundColor: colors.background }
  };

  return (
    <Stack.Navigator screenOptions={sharedScreenOptions}>
      {auth.session ? (
        <>
          <Stack.Screen
            name="MainTabs"
            options={{ title: "CampusPulse", headerShown: false }}
          >
            {() => <MainTabs />}
          </Stack.Screen>
          <Stack.Screen
            name="ChallengeDetail"
            options={{ title: "Challenge Details" }}
          >
            {(props) => <ChallengeDetailScreen {...props} auth={auth} />}
          </Stack.Screen>
        </>
      ) : (
        <Stack.Screen name="Login" options={{ headerShown: false }}>
          {(props) => <LoginScreen {...props} auth={auth} />}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}
