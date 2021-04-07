import React from 'react';
import { useContext, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView, TextInput } from 'react-native'

import { NavigationContainer, DefaultTheme } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack';
import MapComponent from './app/Map';
import Store from './app/Store';
import Product from './app/Product';
import CheckOut from './app/CheckOut';
import Account from './app/Account';
import DropPoints from './app/DropPoints';
import Purchases from './app/Purchases';
import { AppContext, Context } from './app/context/Context';

import { Input } from "./app/Account"
import OrderTracker from './app/OrderTracker';

const { width, height } = Dimensions.get("window")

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
    },
    backButton: {
        height: 60,
        width: 60,
        justifyContent: "center",
        alignItems: "center"
    }
}

const App = () => {

    const [app] = useContext(Context)

    const CSS = StyleSheet.create({
        authWrapper: { 
            width,
            height,
            position: "absolute",
            top: 0
        },
        blocker: {
            width,
            height,
            backgroundColor: theme.colors.dropBackground
        },
        authCard: {
            position: "absolute",
            bottom: 0,
            width,
            backgroundColor: theme.colors.white,
            paddingVertical: 20
        },
        title: {
            fontSize: 30,
            fontWeight: "bold",
            marginVertical: 20,
            color: theme.colors.text
        }
    })

    const [phone, setPhone] = useState("")

    return (
        <View style={{ flex: 1 }}>
            <NavigationContainer theme={theme}>
                <Stack.Navigator screenOptions={{ header: () => null }}>
                    <Stack.Screen name="landing page" component={MapComponent} />
                    <Stack.Screen name="store front" component={Store} />
                    <Stack.Screen name="product view" component={Product} />
                    <Stack.Screen name="checking out" component={CheckOut} />
                    <Stack.Screen name="My Account" component={Account} />
                    <Stack.Screen name="Drop Points" component={DropPoints} />
                    <Stack.Screen name="Purchases" component={Purchases} />
                    <Stack.Screen name="Order Tracker" component={OrderTracker} />
                </Stack.Navigator>
            </NavigationContainer>
            {app.authorize && (
                <View style={CSS.authWrapper}>
                    <View style={CSS.blocker} />
                    <View style={CSS.authCard}>
                        <ScrollView style={{ marginHorizontal: 16 }}>
                            <Text style={CSS.title}>Signing Up</Text>
                            <Text>An sms will be sent to your phone, data charges may or may not apply.</Text>
                            <View style={CSS.inputWrapper} >
                                <TextInput maxLength={1} value="+27" />
                                <TextInput maxLength={1} />
                            </View>
                        </ScrollView>
                    </View>
                </View>
            )}
        </View>
    )
}

function AppWrapper() {
    return (
        <AppContext>
            <App />
        </AppContext>
    )
}

export default AppWrapper;