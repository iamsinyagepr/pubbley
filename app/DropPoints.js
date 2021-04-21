import { useTheme } from "@react-navigation/native"
import React, { useState, useEffect } from "react"
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Dimensions, ScrollView, Animated } from "react-native"

import Map, { Marker, PROVIDER_GOOGLE } from "react-native-maps"
import geo from "@react-native-community/geolocation"

import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"

import faker from "faker"

const { width, height } = Dimensions.get("window")

function animate(prop, toValue) {

    Animated.timing(prop, {
        toValue,
        duration: 200,
        useNativeDriver: true
    }).start()
}

function DropPoints({ navigation: { goBack }, route }) {

    const { white, text, dropBackground, gray, primary, background } = useTheme().colors

    const CSS = StyleSheet.create({
        headerWrapper: {
            flexDirection: "row",
            alignItems: "center",
            position: "absolute",
            top: 0
        },
        searchField: {
            backgroundColor: white,
            width: width - 60,
            borderRadius: 50,
            position: "relative",
            flexDirection: "row",
            alignItems: "center"
        },
        backButton: {
            height: 60,
            width: 50,
            justifyContent: "center",
            alignItems: "center"
        },
        locationsWrapper: {
            backgroundColor: white,
            width,
            position: "absolute",
            bottom: -height + 200,
            borderTopRightRadius: 10,
            borderTopLeftRadius: 10,
            paddingTop: 20,
            height: height - 80,
        },

        title: {
            fontWeight: "bold",
            fontSize: 20,
            marginHorizontal: 16,
            color: text
        },
        instructions: {
            marginHorizontal: 16,
            paddingBottom: 20,
            color: primary
        },
        background: {
            position: "absolute",
            width, height,
            backgroundColor: dropBackground
        },

        locationWrapper: {
            marginHorizontal: 16,
            // height: 70,
            marginVertical: 5,
            borderBottomColor: gray,
            // borderBottomWidth: 1,
            paddingBottom: 15
        },
        locationTitle: {
            fontWeight: "bold",
            fontSize: 16,
            color: text,
        },
        locationInstruction: {
            fontSize: 15,
            fontWeight: "500",
            color: gray
        },
        lastDelivery: {
            marginTop: 5,
            fontSize: 13
        },

        locationCard: {
            position: "absolute",
            bottom: 20,
            // height: 160,
            width: width - 20,
            marginHorizontal: 10,
            borderRadius: 16,
            backgroundColor: white,
        },
        locationButtons: {
            flexDirection: "row",
            width: 130,
            alignSelf: "flex-end",
            justifyContent: "space-between",
            marginHorizontal: 20,
            paddingBottom: 25
        },
        buttonText: {
            fontSize: 16,
            fontWeight: "500"
        },

        editTab: {
            position: "absolute",
            bottom: 0,
            width,
            borderTopRightRadius: 10,
            borderTopLeftRadius: 10,
            backgroundColor: white,
            paddingTop: 30
        },

        marker: {
            backgroundColor: primary,
            width: 40,
            height: 40,
            borderRadius: 50,
            justifyContent: "center",
            alignItems: "center",
            position: "relative"
        }
    })

    const [drawer, setDrawer] = useState(false)
    const translateY = useState(new Animated.Value(0))[0]
    const opacity = useState(new Animated.Value(0))[0]
    const textOpacity = useState(new Animated.Value(0))[0]

    function toggleDrawer() {
        if(drawer) {
            animate(translateY, 0)
            animate(opacity, 0)
            animate(textOpacity, 0)
            setTimeout(() => setDrawer(false), 200)
            return
        }
        
        setDrawer(true)
        animate(translateY, -(height - 220) )
        animate(opacity, 1)
        animate(textOpacity, 1)
    }

    useEffect(() => {

        if(route?.params?.select) {
            toggleDrawer()
        }

    }, [route?.params?.select])

    const [isFocused, setIsFocused] = useState(false)

    function toggleFocus() {

        if(isFocused) {
            animate(translateY, 0)
            setIsFocused(false)
            return
        }

        animate(translateY, height)
        setIsFocused(true)

    }

    const [locationCard, setLocationCard] = useState(false)
    const [locationEditCard, setLocationEditCard] = useState(false)
    const transCard = useState(new Animated.Value(200))[0]
    const transEdit = useState(new Animated.Value(200))[0]

    function toggleCards(card, stateUpdate, translate) {

        if(route?.params?.select) {
            return
        }
        
        if(card) {
            animate(translate, height)
            setTimeout(() => stateUpdate(false), 100)
            setTimeout(() => animate(translateY, -(height - 220)), 50)
            return
        }

        animate(translateY, height)
        stateUpdate(true)
        setTimeout(() => animate(translate, 0), 100)

    }

    const setLocation = () => toggleCards(locationCard, setLocationCard, transCard)
    const editLocation = () => toggleCards(locationEditCard, setLocationEditCard, transEdit)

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
        <View style={{ flex: 1, backgroundColor: background }}>
            <Map provider={PROVIDER_GOOGLE}
                    style={{ height, width }}
                    region={region}
            >
                <Marker coordinate={region}>
                    <View style={CSS.marker}>
                        <Icon name="home" color={white} size={25} />
                    </View>
                </Marker>
            </Map>
            <View style={CSS.headerWrapper}>
                <TouchableOpacity onPress={goBack} style={CSS.backButton}>
                    <IconB name="arrow-back-ios" color={text} size={25} />
                </TouchableOpacity>
                <View style={CSS.searchField}>
                    <Icon name="map-pin" style={{ marginHorizontal: 10 }} color={text} size={25} />
                    <TextInput placeholder="Search Location" onFocus={toggleFocus} onBlur={toggleFocus} />
                </View>
            </View>
            {drawer && <Animated.View style={[CSS.background, { opacity }]} ></Animated.View>}
            <Animated.View style={[CSS.locationsWrapper, { transform: [{ translateY }]}]}>
                <TouchableOpacity onPress={toggleDrawer}>
                    <IconB name={"keyboard-arrow".concat(drawer ? "-down" : "-up")} size={40} style={{ alignSelf: "center"}} color={text} />
                </TouchableOpacity>
                <ScrollView>
                    <Text style={CSS.title}>Drop Points</Text>
                    <Animated.Text style={[CSS.instructions, {  opacity: textOpacity }]}>
                        Tap & Release to edit or Tap & Hold to delete.
                    </Animated.Text>
                    {[1,2,3,4,5].map((location) => (
                        <TouchableOpacity onPress={editLocation} onLongPress={setLocation} key={"location-" + location} style={CSS.locationWrapper}>
                            <Text style={CSS.locationTitle} numberOfLines={1}>
                                <Icon color={text} name="map-pin" /> {faker.address.streetName()},{faker.address.county()}
                            </Text>
                            <Text style={CSS.locationInstruction}>Call when at the gate</Text>
                            <Text style={CSS.lastDelivery}>Last Delivery: 2 days ago</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </Animated.View>
            {locationCard &&
                <Animated.View style={[CSS.locationCard, { transform: [{ translateY: transCard }]}]}>
                    <View style={{ marginHorizontal: 20, marginBottom: 25, marginTop: 25 }}>
                        <Text style={[CSS.locationTitle, { fontSize: 18 }]} numberOfLines={1}>
                            <Icon color={text} name="map-pin" /> {faker.address.streetName()}, {faker.address.county()}
                        </Text>
                        <Text style={CSS.locationInstruction}>Call when at the gate</Text>
                    </View>
                    <View style={CSS.locationButtons}>
                        <TouchableOpacity onPress={setLocation}>
                            <Text style={[CSS.buttonText, { color: primary }]}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Text style={[CSS.buttonText, { color: "red" }]}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            }
            {locationEditCard && 
                <Animated.View style={[CSS.editTab, { transform: [{ translateY: transEdit }]}]}>
                    <View style={{ marginHorizontal: 16 }}>
                        <Text style={[CSS.locationTitle, { fontSize: 18 }]} numberOfLines={1}>
                            {faker.address.streetName()}, {faker.address.county()}
                        </Text>
                        {/* <Text style={[CSS.locationInstruction, { marginTop: 20 }]}>Driver Instruction</Text> */}
                        <TextInput 
                            numberOfLines={3}
                            placeholder="Driver instructions."
                            style={{ marginBottom: 20 }}
                            />
                    </View>
                    <View style={CSS.locationButtons}>
                        <TouchableOpacity onPress={null}>
                            <Text style={[CSS.buttonText, { color: primary }]}>Save</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={editLocation}>
                            <Text style={[CSS.buttonText, { color: "red" }]}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            }
        </View>
    )
}

export default DropPoints