import React, { useEffect, useState } from 'react'

import { useTheme } from '@react-navigation/native'
import { Dimensions, View, StyleSheet, TextInput, TouchableOpacity, Text, Image,
    Pressable, Animated, ScrollView
} from 'react-native'

import Map, { PROVIDER_GOOGLE } from "react-native-maps"
import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"

import geo from "@react-native-community/geolocation"

const { width, height } = Dimensions.get("window")

import king from "./assets/burgerking.png"
import kfc from "./assets/kfc.png"
import bucks from "./assets/starBux.png"
import hut from "./assets/pizzaHut.png"

import kotas from "./assets/KotaLove.jpg"
import burgers from "./assets/burderToo.jpg"
import fries from "./assets/fries.png"
import sides from "./assets/sides.jpg"

const DRAWERHEIGHT = 270

function animate(prop, toValue) {

    Animated.timing(prop, {
        toValue,
        duration: 200,
        useNativeDriver: true
    }).start()
}


function SearchBar({ isSearching, nav, mapView }) {

    const CSS = StyleSheet.create({
        wrapper: {
            position: "absolute",
            top: 0,
            left: 0,
            height: 60,
            width,
        },
        searchWrapper: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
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

    const { text } = useTheme().colors

    const translateY = useState(new Animated.Value(0))[0]
    const opacity = useState(new Animated.Value(1))[0]

    useEffect(() => {

        if(nav && mapView) animate(translateY, -10)
        if(!nav && mapView) animate(translateY, 0)

        if(nav && mapView) animate(opacity, 0)
        if(!nav && mapView) animate(opacity, 1)

    }, [ nav ])


    return  <Animated.View style={[CSS.wrapper, { opacity, transform: [{ translateY }]}]}>
            <View style={CSS.inputWrapper}>
                <View style={CSS.searchWrapper}>
                    <Icon name="map-pin" size={25} style={CSS.icon} color={text} />
                    <TextInput
                        style={{ width: width - 100 }}
                        onFocus={() => isSearching(true)}
                        onBlur={() => isSearching(false)}
                        placeholder="Search Store By Name" />
                </View>
                <TouchableOpacity>
                    <Icon name="settings" size={25} color={text} />
                </TouchableOpacity>
            </View>
        </Animated.View>
}

function Chips({ data, position, top, left, active, searching, mapView }) {

    const theme = useTheme()
    const { white, text} = theme.colors

    const opacity = useState(new Animated.Value(1))[0]
    const topValue = useState(new Animated.Value(0))[0]

    useEffect(() => {

        if(searching && mapView) animate(opacity, 0)
        if(!searching && mapView) animate(opacity, 1)

        if(searching && mapView) animate(topValue, -10)
        if(!searching && mapView) animate(topValue, 0)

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
                let backgroundColor = item === active ? text : white;
                let color = item === active ? white : text
                
                return (
                    <TouchableOpacity style={[
                        CSS.chip, { 
                            marginLeft,
                            marginRight,
                            backgroundColor
                        }]}>
                        <Text style={{ color }} ><Icon name="filter" color={color} /> {item}</Text>
                    </TouchableOpacity>
            )}}
        />
    )
}

function BottomNavigator({ searching, toggleDrawer, map }) {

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
            width: 40,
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
            right: 10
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

    const [drawer, setDrawer, nav, drawerData] = toggleDrawer;
    const [mapView, setMapview] = map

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
                <Pressable style={CSS.navIcon} onPress={() => setMapview(!mapView)}>
                    <Icon name={mapView ? "home" : "map" } color={text} size={28} />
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

function StoresView({ searching, nav, navigation, map }) {
    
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
        if(!nav && !map) animate(translateY, 0)

    }, [nav])

    useEffect(() => {

        if(map) animate(translateY, height)
        if(!map && !nav) animate(translateY, 0)

    }, [map])

    const CSS = StyleSheet.create({
        wrapper: {
            position: "absolute",
            bottom: 100
        },
        storeCard: {
            backgroundColor: white,
            width: 300,
            height: 160,
            borderRadius: 20,
            margin: 10,
            flexDirection: 'row',
            alignItems: 'center'
        },
        image: {
            height: 120,
            width: 120,
            borderRadius: 20,
            margin: 5
        },
        title: {
            fontSize: 20,
            fontWeight: 'bold',
            color: text
        },
        menuList: {
            color: gray,
            fontSize: 13 
        }
    })

    return (
        <Animated.FlatList
            style={[CSS.wrapper, { transform: [{ translateY }] }]}
            horizontal
            showsHorizontalScrollIndicator={false}
            data={stores}
            keyExtractor={(item) => item.name }
            renderItem={({ item }) => {
                return (
                    <Pressable
                        onPress={() => navigation.navigate("store front")}
                        style={CSS.storeCard}
                    >
                        <Image style={CSS.image} source={item.image} />
                        <View style={{ paddingHorizontal: 5, maxWidth: 180 }}>
                            <Text style={CSS.title} >{item.name}</Text>
                            <Text style={CSS.menuList}>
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

function StoreListView({ navigation }) {

    const meals = [
        {
            name: "Silly Willy",
            image: burgers,
            price: 5000,
            company: "Burger_King"
        },
        {
            name: "Large Fries",
            image: fries,
            price: 6000,
            company: "Fish_And_Chips"
        },
        {
            name: "Gwara-Gwara",
            image: kotas,
            price: 1000,
            company: "Kota_Too"
        },
        {
            name: "Onion Rings",
            image: sides,
            price: 6000,
            company: "The_Wing_House"
        }
    ]

    const { text, gray, white } = useTheme().colors

    const CSS = StyleSheet.create({
        image: {
            width: width - 30,
            height: 200
        },
        title: {
            fontSize: 17,
            fontWeight: "700",
            color: text
        },
        price: {
            fontSize: 16,
            fontWeight: "600",
            color: gray
        },
        likes: {
            position: "absolute",
            top: 0,
            right: 0,
            fontSize: 16,
            color: white,
            margin: 10
        }
    })

    return (
        <ScrollView>
            {meals.map(meal => (
                <TouchableOpacity 
                    onPress={() => navigation.navigate("store front")} 
                    style={{ marginHorizontal: 16, marginVertical: 10 }} 
                    key={meal.name}
                >
                    <View style={[CSS.image, { position: "relative" }]}>
                        <Image style={CSS.image} source={meal.image} />
                        <Text style={CSS.likes}>
                            <Icon name="heart" size={16} color={white} /> 15
                        </Text>
                    </View>
                    <Text style={CSS.title}>
                        <Icon name="map-pin" color={text} /> {meal.company}</Text>
                    <Text style={CSS.price}>{meal.name} for R{meal.price/100}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    )

}

function MapComponent({ navigation }) {

    const theme = useTheme()
    const {white, text, dropBackground} = theme.colors

    const [drawerData, setDrawerData] = useState("menu")
    const [mapView, setMapview] = useState(false)
    const [searching, setSearching] = useState(false)
    const [bottomDrawer, setBottomDrawer] = useState(false)
    const [nav, setNav] = useState(false)

    const translateY = useState(new Animated.Value(DRAWERHEIGHT))[0]
    const opacity = useState(new Animated.Value(0))[0]

    const translateX = useState(new Animated.Value(0))[0]
    const translateMap = translateX.interpolate({
        inputRange: [0, width],
        outputRange: [width, 0]
    })

    useEffect(() => {

        if(mapView) animate(translateX, width)
        if(!mapView) animate(translateX, 0)

    }, [mapView])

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
            fontSize: 18,
            color: text,
            paddingVertical: 20,
            fontWeight: "bold"
        },

        listView: {
            position: "absolute",
            top: 140,
            height: height - 270,
            width,
            backgroundColor: white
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

    const [region, setRegion] = useState({
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421
    })

    useEffect(() => {

        geo.getCurrentPosition(({ coords: { latitude, longitude }}) => {
            setRegion({ ...region,  latitude, longitude })
        })

    }, [])
    

    return (
        <View style={{ flex: 1}}>
            <Animated.View style={{ transform: [{ translateX: translateMap }]}}>
                {/* <Map provider={PROVIDER_GOOGLE}
                    style={{ height, width }}
                    region={region}
                /> */}
            </Animated.View>
            <Animated.View style={[CSS.listView, { transform: [{ translateX }]}]}>
                <StoreListView navigation={navigation} />
            </Animated.View>
            <SearchBar isSearching={setSearching} nav={nav} mapView={mapView} />

            <Chips 
                data={[
                    "Fast Food", "Clothing", "Hardwares", "Bars"
                ]}
                active={"Fast Food"}
                searching={searching || nav}
                mapView={mapView}
                position="absolute" top={80} left={0}
            />

            <StoresView 
                navigation={navigation} 
                nav={nav} 
                searching={searching}
                map={!mapView}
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
            <BottomNavigator map={[mapView, setMapview]} toggleDrawer={[bottomDrawer, toggleDrawer, nav, drawerData]}  searching={searching} />
            <Animated.ScrollView style={[CSS.drawerWrapper, { transform: [{ translateY }]} ]} >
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