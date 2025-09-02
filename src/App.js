import {StyleSheet, Text, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createDrawerNavigator} from '@react-navigation/drawer';
import CalendarScreen from "./screens/CalendarScreen";
import MapScreen from "./screens/MapScreen";
import NewScreen from "./screens/NewScreen";
import ProfileScreen from "./screens/ProfileScreen";
import SettingsScreen from "./screens/SettingsScreen";
import LogoutScreen from "./screens/LogoutScreen";
import { ThemeProvider, useTheme } from "./theme/ThemeContext";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabNavigatorScreen() {
    const { theme } = useTheme();
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.secondary,
                tabBarStyle: {
                    backgroundColor: theme.colors.card,
                    borderTopColor: theme.colors.border,
                },
            }}>
            <Tab.Screen name="Calendar" component={CalendarScreen}/>
            <Tab.Screen name="Map" component={MapScreen}/>
            <Tab.Screen name="New" component={NewScreen}/>
        </Tab.Navigator>
    );
}

export default function App() {
    const { theme } = useTheme();
    return (
        <ThemeProvider>
            <NavigationContainer theme={{
                dark: theme.dark,
                colors: {
                    primary: theme.colors.primary,
                    background: theme.colors.background,
                    card: theme.colors.card,
                    text: theme.colors.text,
                    border: theme.colors.border,
                    notification: theme.colors.primary,
                },
            }}>
                <Drawer.Navigator initialRouteName="Home"
                                  screenOptions={{
                                      headerStyle: {
                                          backgroundColor: theme.colors.card,
                                      },
                                      headerTintColor: theme.colors.text,
                                      sceneContainerStyle: {
                                          backgroundColor: theme.colors.background,
                                      },
                                      drawerContentStyle: {
                                          backgroundColor: theme.colors.card,
                                      },
                                      drawerInactiveTintColor: theme.colors.secondary,
                                      drawerActiveTintColor: theme.colors.primary,
                                  }}>
                    <Drawer.Screen name="Home" component={TabNavigatorScreen}/>
                    <Drawer.Screen name="Profile" component={ProfileScreen}/>
                    <Drawer.Screen name="Settings" component={SettingsScreen}/>
                    <Drawer.Screen name="Logout" component={LogoutScreen}/>
                </Drawer.Navigator>
            </NavigationContainer>
        </ThemeProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
