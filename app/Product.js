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
            title: "S",
            available: true,
            selected: false
        },
        {
            title: "M",
            available: true,
            selected: true
        },
        {
            title: "L",
            available: true,
            selected: false
        },
        {
            title: "XL",
            available: false,
            selected: false
        },
    ]

    const { primary, gray, white } = useTheme().colors

    const CSS = StyleSheet.create({
        itemWrapper: {
            width: 60,
            height: 60,
            borderRadius: 10,
            borderWidth: 2,
            justifyContent: "center",
            alignItems: "center",
            position: "relative"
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
        }
    })

    return (
        <FlatList 
            data={sizes}
            contentContainerStyle={{ height: 80, alignItems: "center"}}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.title}
            renderItem={({ item, index }) => (
                <TouchableOpacity style={[
                    CSS.itemWrapper,
                    {
                        marginLeft: index === 0 ? 10 : 5,
                        marginRight: index === sizes.length - 1 ? 10 : 5,
                        borderColor: item.available ? primary : gray,
                    }
                ]}>
                    <Text style={{ color: gray }}>{item.title}</Text>
                    {item.selected && <View style={CSS.Selected} >
                        <IconB name="done" size={15} color={white} />
                    </View>}
                </TouchableOpacity>
            )}
        />
    )
}

function AddOns() {

    const {primary, text, white} = useTheme().colors

    let addOns = [
        {
            name: "Onion Rings",
            image: rings,
            price: 20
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
            marginVertical: 10
        },
        image: {
            width: 70,
            height: 70,
            borderRadius: 20,
            marginHorizontal: 10
        },
        checkBox: {
            width: 25,
            height: 25,
            borderRadius: 5,
            borderWidth: 2,
            position: "absolute",
            bottom: -5,
            right: -5,
            backgroundColor: white
        },
        infoWrapper: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: width - 95
        },
        itemName: {
            fontSize: 18,
            fontWeight: "bold",
            color: text
        },
        itemPrice: {
            marginTop: 10,
            fontWeight: "bold",
            color: primary,
            fontSize: 15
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
        }
    })

    return addOns.map((item) => (
        <View key={item.name} style={CSS.wrapper}>
            <Image source={item.image} style={CSS.image} />
            <View style={CSS.infoWrapper} >
                <View>
                    <Text style={CSS.itemName}>{item.name}</Text>
                    <Text style={CSS.itemPrice}>R{item.price}.00</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center"}}>
                    <TouchableOpacity>
                        <Icon name="minus" size={25} color={text} />
                    </TouchableOpacity>
                    <View style={CSS.quantifyValue}>
                        <Text style={CSS.quantity}>0</Text>
                    </View>
                    <TouchableOpacity>
                        <Icon name="plus" size={25} color={text} />
                    </TouchableOpacity>
                </View>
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
            height: height * 0.6,
            position: "relative"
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
            fontSize: 40,
            fontWeight: "bold",
        },
        itemPrice: {
            fontSize: 50,
            fontWeight: "bold",
            color: white,
            top: -10
        },

        productData: {
            position: "absolute",
            bottom: 0,
            width,
            height: height - 80
        },
        dummySpace: {
            width,
            height: height * 0.51
        },
        slideBackground: {
            position: "absolute",
            bottom: -height * 0.53,
            width,
            height: height - 60,
            backgroundColor: white,
            borderTopRightRadius: 10,
            borderTopLeftRadius: 10
        },
        title: {
            fontSize: 20,
            fontWeight: "bold",
            marginHorizontal: 10,
            paddingTop: 20,
            color: text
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

    const opacity = scrollY.interpolate({
        inputRange: [0, 50],
        outputRange: [0, 0.9]
    })

    let inputRange = [0, height * 0.6 - 60, height * height]

    const translateTitles = scrollY.interpolate({
        inputRange,
        outputRange: [0, -height * 0.40, -height * 0.40 ]
    })

    const opacityTitles = scrollY.interpolate({
        inputRange,
        outputRange: [1, 0, 0]
    })

    const translateY = scrollY.interpolate({
        inputRange,
        outputRange: [0, -height * 0.4 - 70, -height * 0.4 - 70]
    })

    return (
        <View style={{ flex: 1, backgroundColor: white }}>
            <ImageBackground source={kotas} style={CSS.imageWrapper}>
                <Animated.View style={[CSS.background, { opacity }]} />
                <LinearGradient style={CSS.backgroundB} colors={["transparent", "rgba(0,0,0,0.5)"]} />
                <View style={CSS.navWrapper}>
                    <Pressable style={CSS.backButton} onPress={() => goBack()}>
                        <IconB name="arrow-back-ios" color={white} size={25} />
                    </Pressable>
                </View>
                <Animated.View pointerEvents="none" style={[CSS.infoBox, { opacity: opacityTitles,transform: [{ translateY: translateTitles }] }]}>
                    <Text style={CSS.itemName}>Burger Name</Text>
                    <Text style={CSS.itemPrice}>R25.55</Text>
                </Animated.View>
            </ImageBackground>
            <Animated.View style={[CSS.slideBackground, { transform: [{ translateY }]}]} />
            <Animated.ScrollView style={CSS.productData} showsVerticalScrollIndicator={false} onScroll={scrolling}>
                <View style={CSS.dummySpace} />
                <Text style={CSS.title}>Sizes</Text>
                <Text style={CSS.subTitle}>Select meal size</Text>
                <Sizes />
                <Text style={CSS.title}>Add - Ons</Text>
                <Text style={CSS.subTitle}>Select 1 Add-On for free</Text>
                <AddOns />
                <FlatButton left="Add To Bag" right="R25.00" />
                <Text style={CSS.title}>Product Details</Text>
                <Text style={CSS.subTitle}>
                    {faker.commerce.productDescription()}
                </Text>
            </Animated.ScrollView>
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