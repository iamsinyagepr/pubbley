import React from 'react';
import { View, Text } from 'react-native'

import { NavigationContainer, DefaultTheme } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack';
import MapComponent from './app/Map';
import Store from './app/Store';
import Product from './app/Product';
import CheckOut from './app/CheckOut';
import Account from './app/Account';
import DropPoints from './app/DropPoints';
import Purchases from './app/Purchases';

const Stack = createStackNavigator()

const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: "#2680EB",
        secondary: "#F5F5FC",
        text: "#141414",
        background: "#EDEEF2",
        gray: "#7A7A7A",
        white: "#FFFFFF",
        dropBackground: "rgba(0,0,0,0.4)",
        highlight: "#F5F5FC"
    }
}

const App = () => {

    return (
        <NavigationContainer theme={theme}>
            <Stack.Navigator screenOptions={{ header: () => null }}>
                <Stack.Screen name="landing page" component={MapComponent} />
                <Stack.Screen name="store front" component={Store} />
                <Stack.Screen name="product view" component={Product} />
                <Stack.Screen name="checking out" component={CheckOut} />
                <Stack.Screen name="My Account" component={Account} />
                <Stack.Screen name="Drop Points" component={DropPoints} />
                <Stack.Screen name="Purchases" component={Purchases} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default App;