import { useTheme } from '@react-navigation/native';
import React, { useEffect, useState } from 'react'
import { Text, View, Dimensions, ImageBackground,
    StyleSheet, TouchableOpacity, Image, FlatList, Animated, Pressable, TextInput
} from "react-native";

import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"

//menu-images
//remove for production
import kotas from "./assets/KotaLove.jpg"
import burgers from "./assets/burderToo.jpg"
import fries from "./assets/fries.png"
import sides from "./assets/sides.jpg"

import kotas2 from "./assets/kotaT.jpg"
import kotas3 from "./assets/kotasonweb.jpg"

import { FlatButton } from './components/Buttons';

const { width, height } = Dimensions.get("window")

function animate(prop, toValue) {

    Animated.timing(prop, {
        toValue,
        duration: 200,
        useNativeDriver: true
    }).start()

}


function MenuItem({ item, index, images, active, toggle }) {

    const { text, primary, gray } = useTheme().colors

    const CSS = StyleSheet.create({
        //
        menuItemItem: {
            height: 85,
            width: 85,
        },
        menuTitle: {
            textAlign: 'center',
            // fontSize: 16,
            fontWeight: 'bold',
            color: active ? primary : gray
        },
        wrapper: {
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderWidth: 2,
            borderColor: active ? primary : gray,
            borderRadius: 50
        }
    })

    const scale = useState(new Animated.Value(1))[0]
    const scaleText = useState(new Animated.Value(1))[0]

    useEffect(() => {

        if(active) animate(scale, 1.1)
        if(!active) animate(scale, 1)

        if(active) animate(scaleText, 0)
        if(!active) animate(scaleText, 1)

    }, [active])

    return (
        <Animated.View style={[CSS.wrapper, {
                marginLeft: index === 0 ? 10 : active ? 15  : 0,
                marginRight: index === images.length  - 1 ? 10 : active ? 15  : 10,
                transform: [{ scale }]
            }
        ]}>
            <TouchableOpacity onPress={() => toggle(item.title)}>
               <Text style={[CSS.menuTitle  ]}>
                    <Icon name="filter" color={ active ? primary : gray} />  {item.title}
                </Text>
            </TouchableOpacity>
            {/* {item.image && <Image source={item.image} style={CSS.menuItemItem} />} */}
        </Animated.View>
    )
}

function Products({ navigate }) {

    let products = [
        {
            name: "Kalawa Serve Me",
            image: kotas2,
            price: 5000,
            description: "White bread with a layer of polony and fries topped with a layer of cheese"
        },
        {
            name: "Twin Combo",
            image: kotas3,
            price: 6000,
            description: "White bread with a layer of polony and fries topped with a layer of ..."
        },
        {
            name: "Gwara-Gwara",
            image: kotas,
            price: 1000,
            description: "White bread with a layer of polony and fries topped with a layer of cheese"
        },
        {
            name: "Gwara-Gwarsa",
            image: kotas,
            price: 1000,
            description: "White bread with a layer of polony and fries topped with a layer of cheese"
        },
        {
            name: "Gwara-Gwadra",
            image: kotas,
            price: 1000,
            description: "White bread with a layer of polony and fries topped with a layer of cheese"
        },
    ]

    const theme = useTheme()
    const { text, primary, gray } = theme.colors

    const CSS = StyleSheet.create({
        wrapper: {
            // height: 90,
            width: width - 20,
            marginHorizontal: 10,
            marginVertical: 5,
            flexDirection: 'row',
            justifyContent: "space-between"
        },
        image: {
            width: 70,
            height: 70,
            margin: 10
        },
        infoWrapper: {
            // marginHorizontal: 10
            paddingBottom: 15,
        },
        divider: {
            width: width - 20,
            height: 1,
            marginHorizontal: 10,
            marginBottom: 15,
            backgroundColor:  "rgb(200,200,200)"
        },
        title: {
            fontWeight: "bold",
            fontSize: 16,
            color: text
        },
        desc: {
            fontSize: 13,
            color: gray
        },
        price: {
            fontWeight: "bold",
            fontSize: 16,
            marginTop: 10,
            color: primary
        }
    })

    let wth = width - 20

    return products.map((item) => (
        <View key={item.name}>
            <TouchableOpacity style={CSS.wrapper} onPress={() => navigate("product view")}>
                <View style={[CSS.infoWrapper, {
                    width: item.image ? wth - 90 : wth
                }]}>
                    <Text style={CSS.title}>{item.name}</Text>
                    <Text style={CSS.desc} numberOfLines={2}>{item.description}</Text>
                    <Text style={CSS.price}>R{item.price/100}.00</Text>
                </View>
                {item.image && <Image style={CSS.image} source={item.image} />}
            </TouchableOpacity>
            <View style={CSS.divider} />
        </View>
        )
    )
    
}

function Chips() {

    const values = [
        5, 10, 15, 20, 25, 30, 35, 50, 100, 150, 200, 250, 500
    ]

    const { primary, white } = useTheme().colors

    const CSS = StyleSheet.create({
        quantifiers: {
            flexDirection: "row",
            flexWrap: "wrap"
        },
        chipWrapper: {
            height: 45,
            paddingHorizontal: 20,
            alignItems: "center",
            justifyContent: 'center',
            backgroundColor: primary,
            margin: 5,
            borderRadius: 50
        },
        value: {
            fontSize: 20,
            fontWeight: "bold",
            color: white
        }
    })

    return (
        <View style={CSS.quantifiers}>
            {values.map(value => (
                <TouchableOpacity style={CSS.chipWrapper} key={value}>
                    <Text style={CSS.value}>{value}</Text>
                </TouchableOpacity>
            ))}
        </View>
    )
}

function CartItems({ drawerToggle, navigate }) {

    const theme = useTheme()
    const { dropBackground, white, text, primary, gray } = theme.colors

    const CSS = StyleSheet.create({
        wrapper: {
            width, height,
            position: "absolute",
            top: 0
        },
        blockerWrapper: {
            width, height,
            position: "absolute",
            top: 0,
            backgroundColor: dropBackground
        },
        drawer: {
            width,
            maxHeight: height - 60,
            position: "absolute",
            bottom: 0,
            paddingBottom: 20,
            backgroundColor: white,
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10
        },
        title: {
            fontSize: 20,
            fontWeight: 'bold',
            color: text,
            marginHorizontal: 14,
            paddingVertical: 30
        },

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
        image: {
            width: 85,
            height: 85,
            borderRadius: 20
        },
        infoWrapper: {
            marginHorizontal: 15,
            width: width - 30,
            flexDirection: 'row',
            justifyContent: "space-between",
            alignItems: 'center'
        },
        cardTitle: {
            fontWeight: "bold",
            fontSize: 16,
            color: text
        },
        price: {
            fontWeight: "bold",
            fontSize: 16,
            marginTop: 15,
            color: primary
        },
        quantifier: {
            flexDirection: "row",
            alignItems: 'center'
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
        },
        quantifierTitle: {
            marginHorizontal: 15,
            fontSize: 16,
            marginVertical: 15,
            color: text
        }
    })

    const cartItems = [
        {
            name: "Kalawa Serve Me",
            image: kotas2,
            price: 50,
            description: "1 x Kalawa Serve Me, 1 x Small Chips, 1 x 440ml coke"
        },
        {
            name: "Twin Combo",
            image: kotas3,
            price: 60,
            description: "2 x Twin Combo, 4 x Chips, 2 x Salads"
        },
    ]


    ///animations
    const [showCart, setShowCart] = drawerToggle;
    const translateY = useState(new Animated.Value(height))[0]
    const translateYQuantify = useState(new Animated.Value(height))[0]
    const opacity = useState(new Animated.Value(0))[0]

    const [quantify, setQuantity] = useState(false)

    const quantifyProduct = () => {

        animate(translateY, height)
        setTimeout(() => {

            setQuantity(true)
            setTimeout(() => animate(translateYQuantify, 0), 50)
            
        }, 200)

    }

    const closeQuantify = () => {
        animate(translateYQuantify, height)
        setTimeout(() => {
            setQuantity(false)
        }, 50)
    }

    useEffect(() => {

        if(showCart && !quantify) {
            
            animate(translateY, 0)
            animate(opacity, 1)

        }

        if(quantify) {
            animate(translateY, height)
        }

    }, [showCart, quantify])

    function closeDrawer() {

        animate(translateY, height)
        animate(opacity, 0)

        setTimeout(() => { setShowCart(false) }, 200)

    }

    return (
        <View style={CSS.wrapper}>
            <Animated.View style={[CSS.blockerWrapper, { opacity }]} >
                <Pressable style={{ width, height }} onPress={closeDrawer} />
            </Animated.View>
            <Animated.ScrollView showsVerticalScrollIndicator={false} style={[CSS.drawer, { transform: [{ translateY }]}]} >
                <Text style={CSS.title}>Your KFC Cart</Text>
                {cartItems.map(item => (
                    <View style={CSS.cardWrapper} key={item.name}>
                        <View style={CSS.infoWrapper}>
                            <TouchableOpacity style={{ width: width - 130}} onPress={() => navigate("product view")}>
                                <Text style={CSS.cardTitle}>{item.name}</Text>
                                <Text>{item.description}</Text>
                                <Text style={CSS.price}>+ R{item.price}</Text>
                            </TouchableOpacity>
                            <View style={CSS.quantifier}>
                                <TouchableOpacity>
                                    <Icon name="minus" color={text} size={25} />
                                </TouchableOpacity>
                                <TouchableOpacity onLongPress={quantifyProduct} style={CSS.quantValue}>
                                    <Text style={{ color: white, fontSize: 16, fontWeight: 'bold'}} >1</Text>
                                </TouchableOpacity>
                                <TouchableOpacity>
                                    <Icon name="plus" color={text} size={25} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={CSS.devider} />
                    </View>
                ))}
                <FlatButton left="Check Out" right="R110.00" onPress={() => navigate("checking out")} />
                {cartItems.length > 4 && <View style={{ width, height: 20 }} />}
            </Animated.ScrollView>
            {quantify && 
                <Animated.ScrollView style={[CSS.quantifyField, { transform: [{ translateY: translateYQuantify }]}]}>
                    <TouchableOpacity onPress={closeQuantify}>
                        <IconB name="close" size={25} style={{ alignSelf: "center", margin: 15 }} />
                    </TouchableOpacity>
                    <TextInput onSubmitEditing={closeQuantify} style={CSS.textInput} keyboardType="number-pad" autoFocus />
                    <Text style={CSS.quantifierTitle}>Key in a value or select below</Text>
                    <Chips />
                </Animated.ScrollView>
            }
        </View>
    )
}

function Store({ navigation: { navigate, goBack }}) {

    const theme = useTheme()
    const { dropBackground, white, text } = theme.colors

    const CSS = StyleSheet.create({
        wrapper: {
            flex: 1,
            backgroundColor: white
        },
        background: {
            width,
            height: 300,
            position: 'absolute',
            backgroundColor: text
        },
        navWrapper: {
            justifyContent: 'space-between',
            flexDirection: 'row',
            height: 60,
            alignItems: 'center'
        },
        backButton: {
            height: 60,
            width: 60,
            justifyContent: "center",
            alignItems: "center"
        },
        header: {
            fontSize: 30,
            fontWeight: 'bold',
            color: white,
            marginHorizontal: 15,
            marginTop: 140
        },
        slogan: {
            color: white,
            fontSize: 16,
            marginHorizontal: 15
        },

        menuBar: {
            alignItems: 'center',
            height: 50, 
            marginBottom: 30,
            // backgroundColor: "rgb(240,240,240)"
        },

        //bottom
        itemsBackground: {
            position: 'absolute',
            bottom: 0,
            height: height - 300,
            width,
            backgroundColor: white,
            borderRadius: 10
        },
        itemsListWrapper: {
            position: 'absolute',
            bottom: 0,
            height: height - 90,
            width,
        },
        dummySpace: {
            width,
            height: 220
        },
        title: {
            marginVertical: 20,
            marginHorizontal: 15,
            fontWeight: 'bold',
            fontSize: 18,
            color: text
        },
        menuWrapper: {
            flexDirection: 'row',
            overflow: 'scroll',
            alignItems: 'center'
        }
    })

    // const getImage = (title) => require("./assets/".concat(title))

    let images = [
        { image: kotas, title: "Kotas" },
        { image: burgers, title: "Burgers" },
        { image: fries, title: "Fries" },
        { image: sides, title: "Sides" }
    ]
    const [activeGroup, setActiveGroup] = useState("Kotas")
    function toggle(to) { setActiveGroup(to) }

    const [showCart, setShowCart] = useState(false)
    const scrollY = useState(new Animated.Value(0))[0]

    const inputRange = [0, 210, height * height]

    const scale = scrollY.interpolate({
        inputRange,
        outputRange: [1, 0.7, 0.7]
    })

    const translateY = scrollY.interpolate({
        inputRange,
        outputRange: [0, -210, -210]
    })

    const opacity = scrollY.interpolate({
        inputRange,
        outputRange: [0.4, 1, 1]
    })

    const transText = scrollY.interpolate({
        inputRange,
        outputRange: [0, -180, -180]
    })

    const transTextX = scrollY.interpolate({
        inputRange,
        outputRange: [0, -20, -20]
    })

    return (
        <View style={CSS.wrapper}>
            <ImageBackground style={{ width, height: 300, position: "relative" }} source={burgers} >
                <Animated.View style={[CSS.background, { opacity }]} />
                <View style={CSS.navWrapper}>
                    <TouchableOpacity style={CSS.backButton} onPress={goBack}>
                        <IconB name="arrow-back-ios" color={white} size={25} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setShowCart(true)} style={CSS.backButton}>
                        <Icon name="shopping-cart" color={white} size={25} />
                    </TouchableOpacity>
                </View>
                <Animated.View pointerEvents="none" style={{ transform: [{ translateY: transText }, { scale }, { translateX: transTextX}] }}>
                    <Text style={CSS.header}>KFC - Thohoyandou</Text>
                    <Text style={CSS.slogan}>Finger likin good</Text>
                </Animated.View>
            </ImageBackground>
            <Animated.View style={[CSS.itemsBackground, { transform: [{ translateY }] }]} />
            <Animated.ScrollView showsVerticalScrollIndicator={false} onScroll={Animated.event([ {nativeEvent: { contentOffset: { y: scrollY }}} ], { useNativeDriver: true })} 
                style={CSS.itemsListWrapper}>
                    <View style={CSS.dummySpace} />
                    <Text style={CSS.title}>Our Menu</Text>
                    <FlatList
                        contentContainerStyle={CSS.menuBar}
                        data={images}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={item => item.title}
                        renderItem={({ index, item }) => <MenuItem 
                            index={index}
                            toggle={toggle}
                            item={item}
                            images={images}
                            active={activeGroup === item.title}
                            />
                        }
                    />
                    {/* <Text style={CSS.title}>{activeGroup}</Text> */}
                    <Products navigate={navigate} />
            </Animated.ScrollView>
            {showCart && <CartItems drawerToggle={[showCart, setShowCart]} navigate={navigate} />}
        </View>
    )
}

export default Store;