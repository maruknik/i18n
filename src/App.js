import {StatusBar} from 'expo-status-bar';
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

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabNavigatorScreen() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Calendar" component={CalendarScreen}/>
            <Tab.Screen name="Map" component={MapScreen}/>
            <Tab.Screen name="New" component={NewScreen}/>
        </Tab.Navigator>
    );
}

export default function App() {

    return (
        <NavigationContainer>
            <Drawer.Navigator initialRouteName="Home">
                <Drawer.Screen name="Home" component={TabNavigatorScreen} />
                <Drawer.Screen name="Profile" component={ProfileScreen} />
                <Drawer.Screen name="Settings" component={SettingsScreen} />
                <Drawer.Screen name="Logout" component={LogoutScreen} />
            </Drawer.Navigator>
        </NavigationContainer>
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
