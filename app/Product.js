import { useTheme } from "@react-navigation/native"
import React, { useState } from "react"
import { ImageBackground, Text, View, StyleSheet, Dimensions, Animated, FlatList, 
    TouchableOpacity, Image, Pressable 
} from "react-native"
import LinearGradient from "react-native-linear-gradient"

import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

import kotas from "./assets/burderToo.jpg"
import fries from "./assets/fries.png"
import rings from "./assets/sides.jpg"
import { FlatButton } from "./components/Buttons"

import faker from "faker"

function Sizes({ }) {

    let sizes = [
        {
            title: "Regular Meal",
            available: true,
            selected: false,
            additionalCosts: 0
        },
        {
            title: "Two For Two",
            available: true,
            selected: true,
            additionalCosts: 10
        },
        {
            title: "Mega Meal",
            available: true,
            selected: false,
            additionalCosts: 20
        },
        {
            title: "Mega Meal2",
            available: true,
            selected: false,
            additionalCosts: 20
        },
        {
            title: "Mega Meal3",
            available: true,
            selected: false,
            additionalCosts: 20
        },
    ]

    const { primary, text } = useTheme().colors

    const CSS = StyleSheet.create({
        itemWrapper: {
            width,
            paddingHorizontal: 15,
            height: 45,
            alignItems: "center",
            flexDirection: "row"
        },
        Selected: {
            position: "absolute",
            bottom: -10,
            right: -10,
            width: 20,
            height: 20,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: primary
        },
        radioButton: {
            width: 30,
            height: 30,
            borderWidth: 2,
            borderRadius: 50,
            marginRight: 20
        },
        texts: {
            width: width - 80,
            justifyContent: "space-between",
            flexDirection: "row"
        }
    })

    return sizes.map((item) => (
        <TouchableOpacity key={item.title} style={CSS.itemWrapper}>
            <View style={[CSS.radioButton, { borderColor: item.selected ? primary : text }]}>
                {item.selected && <IconB name="done" size={25} color={item.selected ? primary : text} />}
            </View>
            <View style={CSS.texts}>
                <Text style={{ color: text }}>{item.title}</Text>
                {item.additionalCosts > 0 && <Text style={{ color: primary, fontWeight: "bold" }}>+ R{item.additionalCosts}</Text>}
            </View>
        </TouchableOpacity>
    ))
}

function AddOns() {

    const {primary, text, white} = useTheme().colors

    let addOns = [
        {
            name: "Onion Rings",
            image: rings,
            price: 20,
            selected: true
        },
        {
            name: "Fries",
            image: fries,
            price: 40
        },
    ]

    const CSS = StyleSheet.create({
        wrapper: {
            flexDirection: "row",
            // height: 110,
            width,
            alignItems: "center",
            marginVertical: 10,
            width: width - 30,
            marginHorizontal: 15
        },
        infoWrapper: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginLeft: 16,
            width: width - 30 - 30 - 15
        },
        itemName: {
            color: text
        },
        itemPrice: {
            marginTop: 10,
            fontWeight: "bold",
            color: primary,
            fontSize: 14
        },
        quantifyValue: {
            height: 40,
            width: 40,
            borderRadius: 50,
            marginHorizontal: 5,
            backgroundColor: text,
            justifyContent: "center",
            alignItems: "center"
        },
        quantity: { 
            color: white,
            fontSize: 20,
            fontWeight: "bold"
        },
        radioButton: {
            width: 30,
            height: 30,
            borderWidth: 2,
            borderRadius: 50
        },
    })

    return addOns.map((item) => (
        <View key={item.name} style={CSS.wrapper}>
            <View style={[CSS.radioButton, { borderColor: item.selected ? primary : text }]}>
                {item.selected && <IconB name="done" size={25} color={item.selected ? primary : text} />}
            </View>
            <View style={CSS.infoWrapper} >
                <View>
                    <Text style={CSS.itemName}>{item.name}</Text>
                    <Text style={CSS.itemPrice}>+ R{item.price}.00</Text>
                </View>
                {item.selected && <View style={{ flexDirection: "row", alignItems: "center"}}>
                    <TouchableOpacity>
                        <Icon name="minus" size={25} color={text} />
                    </TouchableOpacity>
                    <View style={CSS.quantifyValue}>
                        <Text style={CSS.quantity}>0</Text>
                    </View>
                    <TouchableOpacity>
                        <Icon name="plus" size={25} color={text} />
                    </TouchableOpacity>
                </View>}
            </View>
        </View>
    ))
}

function Product({ navigation: { goBack }}) {

    const theme = useTheme()
    const { white, text, gray } = theme.colors

    const CSS = StyleSheet.create({
        imageWrapper: {
            width,
            height: 200,
            position: "relative",
            backgroundColor: text
        },
        backButton: {
            height: 60,
            width: 60,
            justifyContent: "center",
            alignItems: "center"
        },
        background: {
            position: "absolute",
            width,
            height: height * 0.6,
            backgroundColor: "rgba(0,0,0,0.3)"
        },
        backgroundB: {
            position: "absolute",
            width,
            height: height * 0.6
        },
        navWrapper: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
        },
        navIons: {
            padding: 15
        },
        infoBox: {
            position: "absolute",
            bottom: 20,
            marginHorizontal: 10
        },
        itemName: {
            color: white,
            fontSize: 30,
            fontWeight: "bold",
        },
        itemPrice: {
            fontSize: 50,
            fontWeight: "bold",
            color: white,
            top: -10
        },
        toBagButton: {
            position: "absolute",
            bottom: 0
        },

        productData: {
            position: "absolute",
            bottom: 0,
            width,
            height: height - 80
        },
        dummySpace: {
            width,
            height: 150
        },
        slideBackground: {
            position: "absolute",
            bottom: -150,
            width,
            height: height - 60,
            backgroundColor: white,
            borderTopRightRadius: 10,
            borderTopLeftRadius: 10
        },
        title: {
            fontSize: 18,
            fontWeight: "bold",
            marginHorizontal: 10,
            paddingTop: 20,
            color: text,

        },
        subTitle: {
            paddingBottom: 20,
            marginHorizontal: 10,
            color: gray
        },

        quantityWrapper: {
            position: "absolute",
            top: 5,
            right: 10,
            flexDirection: "row",
            alignItems: "center"
        },
        quantifyValue: {
            width: 45,
            height: 45,
            borderRadius: 50,
            backgroundColor: white,
            marginHorizontal: 10,
            justifyContent: "center",
            alignItems: "center"
        },
        controller: {
            width: 30,
            height: 30,
            borderRadius: 50,
            backgroundColor: white,
            justifyContent: "center",
            alignItems: "center"
        }
    })

    const scrollY = useState(new Animated.Value(0))[0]

    const scrolling = Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY }}}],
        { useNativeDriver: true }
    )

    let inputRange = [0, 150, height * height]

    const translateTitles = scrollY.interpolate({
        inputRange,
        outputRange: [0, -95, -95 ]
    })

    const scale = scrollY.interpolate({
        inputRange,
        outputRange: [1, 0.5, 0.5]
    })

    const translateY = scrollY.interpolate({
        inputRange,
        outputRange: [0, -130 , -130]
    })

    return (
        <View style={{ flex: 1, backgroundColor: white }}>
            <View style={CSS.imageWrapper}>
                <View style={CSS.navWrapper}>
                    <Pressable style={CSS.backButton} onPress={() => goBack()}>
                        <IconB name="arrow-back-ios" color={white} size={25} />
                    </Pressable>
                </View>
                <Animated.View pointerEvents="none" style={[CSS.infoBox, { transform: [{ translateY: translateTitles }, { scale }] }]}>
                    <Text style={CSS.itemName}>Burger Name</Text>
                    <Text style={CSS.itemPrice}>R25.55</Text>
                </Animated.View>
            </View>
            <Animated.View style={[CSS.slideBackground, { transform: [{ translateY }]}]} />
            <Animated.ScrollView style={CSS.productData} showsVerticalScrollIndicator={false} onScroll={scrolling}>
                <View style={CSS.dummySpace} />
                <Text style={CSS.title}>Product Info</Text>
                <Text style={CSS.subTitle}>
                    {faker.commerce.productDescription()}
                </Text>
                <Text style={CSS.title}>Sizes</Text>
                <Text style={CSS.subTitle}>Select meal size</Text>
                <Sizes />
                <Text style={CSS.title}>Add - Ons</Text>
                <Text style={CSS.subTitle}>Select 1 Add-On for free</Text>
                <AddOns />
                <View style={{ width, height: 90}} />
            </Animated.ScrollView>
            <View style={CSS.toBagButton}>
                <LinearGradient style={{ position: "absolute", height: 70, width, bottom: 0 }} colors={["transparent", white,  white]} />
                <FlatButton icon="shopping-bag" left="Add To Bag" right="R25.00" />
            </View>
            <View style={CSS.quantityWrapper}>
                <TouchableOpacity style={CSS.controller}>
                    <Icon name="minus" size={20} color={text} />
                </TouchableOpacity>
                <View style={CSS.quantifyValue}>
                    <Text style={{ fontSize: 20, fontWeight: "bold", color: text }}>1</Text>
                </View>
                <TouchableOpacity style={CSS.controller}>
                    <Icon name="plus" size={20} color={text} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Product;