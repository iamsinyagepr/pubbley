import React, { useEffect, useState } from 'react'

import { useTheme } from '@react-navigation/native'
import { Dimensions, View, StyleSheet, TextInput, TouchableOpacity, Text, Image,
    Pressable, Animated
} from 'react-native'

import Map, { PROVIDER_GOOGLE } from "react-native-maps"
import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"

// import geo from ""

const { width, height } = Dimensions.get("window")

import king from "./assets/burgerking.png"
import kfc from "./assets/kfc.png"
import bucks from "./assets/starBux.png"
import hut from "./assets/pizzaHut.png"


const DRAWERHEIGHT = 270

function animate(prop, toValue) {

    Animated.timing(prop, {
        toValue,
        duration: 200,
        useNativeDriver: true
    }).start()
}


function SearchBar({ position, top, left, isSearching, nav }) {

    const CSS = StyleSheet.create({
        wrapper: {
            position,
            top,
            left,
            height: 60,
            width
        },
        inputWrapper: {
            backgroundColor: "white",
            width: width - 20,
            height: 50,
            margin: 10,
            marginVertical: 15,
            borderRadius: 50,
            flexDirection: 'row',
            alignItems: "center"
        },
        icon: {
            marginHorizontal: 10
        }
    })

    const translateY = useState(new Animated.Value(0))[0]
    const opacity = useState(new Animated.Value(1))[0]

    useEffect(() => {

        if(nav) animate(translateY, -10)
        if(!nav) animate(translateY, 0)

        if(nav) animate(opacity, 0)
        if(!nav) animate(opacity, 1)

    }, [ nav ])


    return  <Animated.View style={[CSS.wrapper, { opacity, transform: [{ translateY }]}]}>
            <View style={CSS.inputWrapper}>
                <Icon name="map-pin" size={25} style={CSS.icon} />
                <TextInput 
                    onFocus={() => isSearching(true)}
                    onBlur={() => isSearching(false)}
                    placeholder="available shops" />
            </View>
        </Animated.View>
}

function Chips({ data, position, top, left, active, searching }) {

    const theme = useTheme()
    const { white, text} = theme.colors

    const opacity = useState(new Animated.Value(1))[0]
    const topValue = useState(new Animated.Value(0))[0]

    useEffect(() => {

        if(searching) animate(opacity, 0)
        if(!searching) animate(opacity, 1)

        if(searching) animate(topValue, -10)
        if(!searching) animate(topValue, 0)

    }, [searching])

    const CSS = StyleSheet.create({
        wrapper: {
            position,
            left,
            top
        },
        chip: {
            height: 50,
            paddingHorizontal: 20,
            backgroundColor: "white",
            marginHorizontal: 5,
            borderRadius: 50,
            alignItems: "center",
            justifyContent: "center"
        }
    })

    return (
        <Animated.FlatList
            style={[CSS.wrapper, { opacity, transform: [{ translateY: topValue }] }]} 
            data={data}
            horizontal
            showsHorizontalScrollIndicator={false} 
            keyExtractor={(item) => item}
            renderItem={({item, index })  => {

                let Dl = data.length - 1
                let marginLeft = index === 0 ? 10 : 5
                let marginRight = index === Dl ? 10 : 5
                let backgroundColor = item === active ? text : white
                
                return (
                    <TouchableOpacity style={[
                        CSS.chip, { 
                            marginLeft,
                            marginRight,
                            backgroundColor
                        }]}>
                        <Text
                            style={{
                                color: item === active ? white : text
                            }}
                        >{item}</Text>
                    </TouchableOpacity>
            )}}
        />
    )
}

function BottomNavigator({ searching, toggleDrawer }) {

    const theme = useTheme()
    const { white, text, primary } = theme.colors

    const CSS = StyleSheet.create({
        wrapper: {
            position: "absolute",
            bottom: 10,
            width,
        },
        barNav: {
            width: width - 20,
            margin: 10,
            height: 60,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: white,
            borderRadius: 50
        },
        icons: {
            paddingHorizontal: 35
        },
        navIcon: {
            height: 60,
            width: 60,
            position: "relative",
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 20
        },
        activeOrder: {
            width: 10,
            height: 10,
            backgroundColor: "red",
            borderRadius: 20,
            position: "absolute",
            top: 15,
            right: 20
        },
        centerButton: {
            position: "absolute",
            bottom: 20,
            width: 70,
            height: 70,
            backgroundColor: primary,
            borderRadius: 50,
            alignSelf: "center",
            justifyContent: 'center',
            alignItems: 'center'
        }
    })

    const opacity = useState(new Animated.Value(1))[0]
    const topValue = useState(new Animated.Value(0))[0]

    const [drawer, setDrawer, nav, drawerData] = toggleDrawer

    useEffect(() => {

        if(searching) animate(opacity, 0)
        if(!searching) animate(opacity, 1)

        if(searching) animate(topValue, 20)
        if(!searching) animate(topValue, 0)

        if(nav) animate(topValue, -DRAWERHEIGHT )
        if(!nav) animate(topValue, 0)

    }, [searching, nav])

    useEffect(() => {

        if(drawerData === "notifications" && nav) animate(topValue, DRAWERHEIGHT)

    }, [drawerData, nav])

    return (
        <Animated.View style={[CSS.wrapper, { opacity, transform: [{ translateY: topValue }]}]}>
            <View style={CSS.barNav}>
                <Pressable style={CSS.navIcon}>
                    <Icon name="map" color={text} size={28} />
                </Pressable>
                <Pressable style={CSS.navIcon} onPress={() => {
                    !drawer &&  setDrawer(!drawer, "notifications");
                }}>
                    <Icon name="bell" color={text} size={28} />
                    <View style={CSS.activeOrder} />
                </Pressable>
            </View>
            <Pressable onPress={() => setDrawer(!drawer, "menu")} style={CSS.centerButton}>
                <IconB name={"keyboard-arrow-".concat(drawer && drawerData === "menu" ? "down" : "up")} size={40} color={white} />
            </Pressable>

        </Animated.View>
    )
}

function StoresView({ searching, nav, navigation }) {
    
    let stores = [ 
        { image: kfc, name: "KFC" }, 
        { image: king, name: "Burger King" }, 
        { image: hut, name: "Pizza Hut" }, 
        { image: bucks, name: "Star Bucks" } 
    ]
    let theme = useTheme()
    const { primary, gray, text, white} = theme.colors

    const translateY = useState(new Animated.Value(0))[0]

    useEffect(() => {

        if(searching) setTimeout(() => animate(translateY, 90), 50)
        if(!searching) animate(translateY, 0)

    }, [searching])

    useEffect(() => {

        if(nav) animate(translateY, height)
        if(!nav) animate(translateY, 0)

    }, [nav])

    return (
        <Animated.FlatList
            style={{
                position: "absolute",
                bottom: 100,
                transform: [{ translateY }]
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
            data={stores}
            keyExtractor={(item) => item.name }
            renderItem={({ item }) => {
                return (
                    <Pressable
                        onPress={() => navigation.navigate("store front")}
                        style={{
                            backgroundColor: white,
                            width: 300,
                            height: 160,
                            borderRadius: 20,
                            margin: 10,
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}
                    >
                        <Image style={{
                            height: 120,
                            width: 120,
                            borderRadius: 20,
                            margin: 5
                        }} source={item.image} />
                        <View style={{ paddingHorizontal: 5, maxWidth: 180 }}>
                            <Text
                                style={{
                                    fontSize: 20,
                                    fontWeight: 'bold',
                                    color: text
                                }}
                            >{item.name}</Text>
                            <Text
                                style={{
                                    color: gray,
                                    fontSize: 13
                                }}
                            >
                            Gwara-Gwara kota - Vrum Phaa kota - Dagwood  Sandwich
                            </Text>
                            <Text style={{ color: primary, marginTop: 10, fontWeight: 'bold' }}>
                                <IconB name="navigation" color={primary} />
                                15km away
                            </Text>
                        </View>
                    </Pressable>
                )
            }}
        />
    )
}

function  Notifications() {

    const newNot = (title, message, type, createdAt, read) => ({
        title,
        message,
        type,
        createdAt,
        read
    })

    const notifications = [
        newNot("Order 05 - @KFC", "Your order was received by KFC", "New order", new Date().toTimeString()),
        newNot("Order 25 - @Burger_King", "Your order was received by Pizza Hut", "New order", new Date(-2).toTimeString()),
        newNot("Order 27 - @Pizza_Hut", "Your order was received by Burger King", "New order", new Date(-5).toTimeString()),
        newNot("Order 27 - @KFC", "Your order was received by Burger King", "New order", new Date(-5).toTimeString(), true),
        newNot("Order 27 - @KFC", "Your order was received by Burger King", "New order", new Date(-5).toTimeString(), true),
    ]

    const theme = useTheme()
    const { primary, gray, text } = theme.colors

    const CSS = StyleSheet.create({
        wrapper: {
            width,
            minHeight: 80,
            flexDirection: "row",
            alignItems: 'center',
            marginVertical: 2
        },
        icon: {
            margin: 10,
            marginHorizontal: 20
        },
        title: {
            fontWeight: 'bold',
            fontSize: 16
        },
        message: {
            fontSize: 13,
            color: text
        },
        infoWrapper: {
            width: width - 70
        },
        time: {
            marginTop: 5,
            fontSize: 11,
            color: primary,
            fontWeight: "bold"
        }
    })

    

    return notifications.map((item, index ) => {

        let icon =  "notifications"

        return !item.read && (
            <TouchableOpacity style={[CSS.wrapper]} key={item.title + index}>
                <IconB style={CSS.icon} name={icon} color={primary} size={25} />
                <View style={CSS.infoWrapper}>
                    <Text style={[CSS.title, { color: text } ]}>{item.title}</Text>
                    <Text style={[CSS.message, { color: gray }]}>{item.type} - {item.message}</Text>
                    <Text style={CSS.time}>Today, 15:{index}5</Text>
                </View>
            </TouchableOpacity>
        )
    })
    
}

function MapComponent({ navigation }) {

    const theme = useTheme()
    const {white, text, dropBackground} = theme.colors

    const [drawerData, setDrawerData] = useState("menu")
    const [searching, setSearching] = useState(false)
    const [bottomDrawer, setBottomDrawer] = useState(false)
    const [nav, setNav] = useState(false)
    const translateY = useState(new Animated.Value(DRAWERHEIGHT))[0]
    const opacity = useState(new Animated.Value(0))[0]

    function toggleDrawer(open, to) {

        setDrawerData(to)
        if(open) animate(translateY, 0)
        if(open) animate(opacity, 1)

        if(!open) animate(translateY, drawerData === "notifications" ? height : DRAWERHEIGHT)
        if(!open) animate(opacity, 0)

        setTimeout(() => {
            !open && setBottomDrawer(open)
        }, 200)

        open && setBottomDrawer(open)
        setNav(open)

    }

    const CSS = StyleSheet.create({
        drawerWrapper: {
            backgroundColor: white,
            minHeight: DRAWERHEIGHT,
            maxHeight: height,
            width,
            position: 'absolute',
            bottom: 0,
            paddingTop: 20,
            borderTopRightRadius: 10,
            borderTopLeftRadius: 10
        },
        blinder: {
            position: 'absolute',
            width, height,
            backgroundColor: dropBackground
        },
        drawerItem: {
            flexDirection: "row",
            alignItems: "center",
            height: 47
        },
        drawerIcon: {
            margin: 10,
            marginRight: 15
        },
        drawerTitle: {
            marginHorizontal: 16,
            fontSize: 20,
            color: text,
            paddingVertical: 20,
            fontWeight: "bold"
        }
    })


    const navigate = navigation.navigate;
    let draweritems = [
        { icon: "user", title: "My Account", navigate: () => navigate("My Account") },
        { icon: "map-pin", title: "Drop Points", navigate: () => navigate("Drop Points") },
        { icon: "bell", title: "Purchases", navigate: () => navigate("Purchases") },
        { icon: "info", title: "Help & About Zeal", navigate: null },
        { icon: "power", title: "Log Out", navigate: null },
    ]


    return (
        <View style={{ flex: 1}}>

            {/* <Map
                provider={PROVIDER_GOOGLE}
                style={{
                    height,
                    width
                }}
                region={{
                    latitude: 37.78825,
                    longitude: -122.4324,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421
                }}

            /> */}
            <SearchBar 
                isSearching={setSearching} 
                nav={nav} 
                position="absolute" 
                top={0} 
                left={0} 
            />

            <Chips 
                data={[
                    "Fast Food", "Clothing", "Hardwares", "Bars"
                ]}
                active={"Fast Food"}
                searching={searching || nav}
                position="absolute" top={80} left={0}
            />

            <StoresView 
                navigation={navigation} 
                nav={nav} 
                searching={searching} 
            />

            {bottomDrawer && 
                <Animated.View 
                    style={{
                        opacity, 
                        position: 'absolute', 
                        width, 
                        height, 
                        top: 0 
                    }}>
                    <Pressable 
                        onPress={() => toggleDrawer(false, drawerData) } 
                        style={CSS.blinder} />
                </Animated.View>
            }
            <BottomNavigator toggleDrawer={[bottomDrawer, toggleDrawer, nav, drawerData]}  searching={searching} />
            <Animated.ScrollView
                style={[CSS.drawerWrapper,
                    { transform: [{ translateY }]}
                ]}
            >
                {drawerData === "menu" && draweritems.map((item) => (
                    <Pressable style={CSS.drawerItem} onPress={item.navigate} key={item.title}> 
                        <Icon 
                            name={item.icon} 
                            size={25} 
                            color={text} 
                            style={CSS.drawerIcon} 
                        />
                        <Text style={{ color: text }}>
                                {item.title}
                        </Text>
                    </Pressable>
                ))}
                {drawerData === "notifications" && (
                    <View style={{ paddingBottom: 20 }}>
                        <Text style={CSS.drawerTitle}>Notifications (3)</Text>
                        <Notifications  />
                    </View>
                )}
            </Animated.ScrollView>
        </View>
    )
}

export default MapComponent