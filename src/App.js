import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';
import {useTranslation} from "react-i18next";
import {useEffect} from "react";
import {changeLanguage, loadLanguage} from "./i18n";
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import CalendarScreen from "./screens/CalendarScreen";
import MapScreen from "./screens/MapScreen";
import NewScreen from "./screens/NewScreen";

const Tab = createBottomTabNavigator();

export default function App() {
    const {t} = useTranslation();

    useEffect(() => {
        loadLanguage()
    }, []);

    return (
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="Calendar" component={CalendarScreen} />
                <Tab.Screen name="Map" component={MapScreen} />
                <Tab.Screen name="New" component={NewScreen} />
            </Tab.Navigator>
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
