import { useTheme } from "@react-navigation/native";
import React from "react"
import { useState } from "react";
import { Text, TouchableOpacity, View, StyleSheet, Dimensions, ScrollView, Animated, 
    Pressable, Image
} from "react-native";

import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"

import { TotalItem } from "./CheckOut";
import { FlatButton } from "./components/Buttons";

import driver from "./assets/driver.jpg"

const { width, height } = Dimensions.get("window")

function animate(prop, toValue) {

    Animated.timing(prop, {
        toValue,
        duration: 200,
        useNativeDriver: true
    }).start()

}

function OrderItems({ navigate, toggleItem }) {

    const theme = useTheme()
    const { white, text, primary, gray, background } = theme.colors

    const CSS = StyleSheet.create({
        //products card
        
        cardWrapper: {
            width,
            marginBottom: 10
        },
        devider: {
            width: width - 40,
            height: 1,
            backgroundColor: gray,
            alignSelf: "center",
            marginVertical: 12
        },
        infoWrapper: {
            marginHorizontal: 15,
            width: width - 30,
            flexDirection: 'row',
            justifyContent: "space-between"
        },
        cardTitle: {
            fontWeight: "bold",
            fontSize: 16,
            color: text
        },
        price: {
            fontWeight: "bold",
            fontSize: 16,
            marginTop: 15
        },
        quantValue: {
            width: 40,
            height: 40,
            backgroundColor: text,
            borderRadius: 50,
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 5
        },
        quantifyField: {
            backgroundColor: white,
            width, height
        },
        textInput: { 
            width: width - 20,
            fontSize: 40,
            fontWeight: "bold",
            marginHorizontal: 10,
            marginBottom: 15
        }
    })

    const cartItems = [
        {
            name: "Kalawa Serve Me",
            price: 50,
            description: "1 x Kalawa Serve Me, 1 x Small Chips, 1 x 440ml coke",
            status: false
        },
        {
            name: "Twin Combo",
            price: 60,
            description: "2 x Twin Combo, 4 x Chips, 2 x Salads",
            status: true
        },
    ]

    return cartItems.map((item, index) => (
        <View style={CSS.cardWrapper} key={item.name}>
            <View style={CSS.infoWrapper}>
                <TouchableOpacity style={{ width: width - 90}} onPress={null}>
                    <Text style={CSS.cardTitle}>{item.name}</Text>
                    <Text>{item.description}</Text>
                    <Text style={[CSS.price, { color: item.status ? primary : "red" }]}>
                        {item.status ? "+" : "-"} R{item.price}
                    </Text>
                </TouchableOpacity>
                <Text style={{ color: item.status ? primary : "red" }}>{item.status ? "Available" : "OS"}</Text>
            </View>
            {index !== cartItems.length - 1 && <View style={CSS.devider} />}
        </View>
    ))
}

function OrderTracker({ navigation: { goBack }}) {
    
    const {backButton, colors} = useTheme()
    const { text, white, background, primary, gray, dropBackground } = colors

    const CSS = StyleSheet.create({
        title: {
            fontSize: 23,
            fontWeight: "bold",
            color: text
        },
        titleBar: {
            fontSize: 16,
            fontWeight: "bold",
            paddingVertical: 20,
            paddingHorizontal: 15,
            color: text,
            backgroundColor: background,
            marginVertical: 30
        },
        orderTitle: {
            fontSize: 16,
            fontWeight: "bold",
            color: text
        },
        orderSubText: {
            color: gray,
            fontSize: 14
        },
        orderWrapper: {
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            backgroundColor: white,
            paddingTop: 30,
            paddingBottom: 30
        },

        trackerInfo: {
            position: "absolute",
            bottom: 0,
            backgroundColor: white,
            paddingTop: 30,
            width,
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10
        },

        driver: {
            flexDirection: "row",
            marginBottom: 20
        },
        image: {
            width: 95,
            height: 95,
            marginHorizontal: 16,
            borderRadius: 50
        },
        driverTitle: {
            fontSize: 16,
            fontWeight: "bold",
            color: text
        },
        status: {
            color: primary
        },
        buttons: {
            width: 100,
            height: 40,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 10,
            borderColor: text,
            borderWidth: 1,
            marginVertical: 10,
            marginRight: 10
        }
    })

    const [track, setTrackInfo] = useState(false)
    const translateY = useState(new Animated.Value(height))[0]
    const opacity = useState(new Animated.Value(0))[0]

    function trackOrder() {

        if (track) {
            animate(translateY, height)
            animate(opacity, 0)
            setTimeout(() => setTrackInfo(false), 200)
            return
        }

        animate(translateY, 0)
        animate(opacity, 1)
        setTrackInfo(true)
    }

    const address = (
        <View style={{ marginHorizontal: 16, marginBottom: 30 }}>
            <Text style={CSS.orderTitle}>Delivery Address</Text>
            <Text style={CSS.orderSubText}>The angel street, Dzindi, Limpopo</Text>
            <Text style={[CSS.orderSubText, { color: primary, marginTop: 20 }]}>Call when at the gate</Text>
        </View>
    )

    return (
        <View style={{ flex: 1, backgroundColor: text }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between"}}>
                <TouchableOpacity onPress={goBack} style={[backButton ]}>
                    <IconB name="arrow-back-ios" color={white} size={25}  />
                </TouchableOpacity>
                <View style={{ flexDirection: "row"}}>
                    <TouchableOpacity onPress={trackOrder} style={[backButton ]}>
                        <Icon name="navigation" color={white} size={25}  />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={null} style={[backButton ]}>
                        <Icon name="message-circle" color={white} size={25}  />
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView style={CSS.orderWrapper} showsVerticalScrollIndicator={false}>
                <View style={{ paddingHorizontal: 15 }}>
                    <Text style={CSS.title}>KFC - Order #265</Text>
                    <Text>Ref-Id - 25sddrf6985s3211</Text>
                    <Text style={{ marginTop: 10, color: primary, fontSize: 13, fontWeight: "bold" }}>Today, 15:25</Text>
                </View>
                <Text style={CSS.titleBar}><Icon name="shopping-bag" size={16}/> Your Bag</Text>
                <OrderItems navigate={null} />
                <Text style={CSS.titleBar}>Delivery Info</Text>
                {address}
                <TotalItem title="Distance" value="20km" />
                <TotalItem title="Urgency" value="ASAP" />
                <TotalItem title="Delivery Fee" value="R10.00" />
                <Text style={CSS.titleBar}>Order Totals</Text>
                <TotalItem title="Subtotal" value="R30.00" />
                <TotalItem title="Service Fee" value="R2.00" />
                <TotalItem title="Small Order Fee" value="R0.00" />
                <TotalItem title="Delivery Fee" value="R5.00" />
                <TotalItem title="Tax" value="R4.00" />
                <View style={{ paddingBottom: 20 }}>
                    <FlatButton left="Order Total" right="R41.00" />
                </View>
            </ScrollView>
            {track && <Animated.View style={{ width, height, position: "absolute", backgroundColor: dropBackground, opacity }} >
                <Pressable style={{ width, height }} onPress={trackOrder} />
            </Animated.View>}
            <Animated.View style={[CSS.trackerInfo, { transform: [{ translateY }] }]}>
                <View style={CSS.driver}>
                    <Image style={CSS.image} source={driver} />
                    <View>
                        <View>
                            <Text style={CSS.driverTitle}>Khaya Thapelo</Text>
                            <Text style={CSS.status}>Status: On my way to you</Text>
                        </View>
                        <View style={{ flexDirection: "row" }}>
                            <TouchableOpacity style={CSS.buttons}>
                                <Text style={{ color: text }}><Icon name="phone"/> Call</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={CSS.buttons}>
                                <Text style={{ color: text }}><Icon name="message-circle" /> Chat</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                {address}
                <FlatButton left="Show On Map" />
            </Animated.View>
        </View>
    )

}

export default OrderTracker;