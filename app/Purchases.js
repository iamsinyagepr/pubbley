import { useTheme } from "@react-navigation/native"
import React, { useState } from "react"
import { Text, View, Dimensions, TextInput, StyleSheet, Pressable, ScrollView,
    Animated, FlatList, TouchableOpacity, Image
} from "react-native"

import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"
import { useEffect } from "react/cjs/react.development"

import driver from "./assets/driver.jpg"

const { width, height } = Dimensions.get("window")


function animate(prop, toValue) {

    Animated.timing(prop, {
        toValue,
        duration: 200,
        useNativeDriver: true
    }).start()
}

function  Notifications({ notifications }) {

    const theme = useTheme()
    const { primary, gray, text, highlight, white } = theme.colors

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
        },

        reviewWrapper: {
            backgroundColor: highlight,
            flexDirection: "row",
            paddingVertical: 20,
            marginVertical: 10
        },
        buttonsWrapper: {
            flexDirection: "row",
            alignSelf: "flex-end"
        },
        buttonText: {
            marginHorizontal: 10,
            marginVertical: 10
        },
        reviewButton: {
            fontSize: 14,
            fontWeight: "700"
        },

        driverImage: {
            width: 30,
            height: 30,
            marginHorizontal: 16,
            borderRadius: 50
        },
        ratingBox: {
            height: 80,
            borderRadius: 20,
            width: width - 80,
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center"
        },
        commentReview: {
            marginTop: 10
        },
        inputFIeld: {
            backgroundColor: white
        }
    })

    

    return notifications.map(({ title, type, read, message, image}, index ) => {

        let icon =  "notifications".concat(read ? "-none" : "")
        let color = read ? gray : primary
        let textColor = read ? gray : text

        return type === "rating" ? (
            <View style={[CSS.reviewWrapper, { backgroundColor: white }]} key={title + index}>
                <Image source={image} style={CSS.driverImage}  />
                <View style={CSS.infoWrapper}>
                    <Text style={[CSS.title, { color: textColor } ]}>{title}</Text>
                    <Text style={[CSS.message, { color: gray }]}>{message}</Text>
                    <View style={CSS.ratingBox}>
                        <TouchableOpacity>
                            <Icon name="star" size={25} color={text} />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Icon name="star" size={25} color={text} />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Icon name="star" size={25} color={text} />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Icon name="star" size={25} color={text} />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Icon name="star" size={25} color={text} />
                        </TouchableOpacity>
                    </View>
                    <Text style={CSS.commentReview}>Leave a comment</Text>
                    <TextInput multiline placeholder="write something..." style={CSS.inputFIeld} />
                </View>
            </View>
        ) : type === "review" ? (
            <View style={CSS.reviewWrapper} key={title + index}>
                <Icon name="message-circle" color={color} size={25} style={CSS.icon}  />
                <View style={CSS.infoWrapper}>
                    <Text style={[CSS.title, { color: textColor } ]}>Review Request</Text>
                    <Text style={[CSS.message, { color: gray }]}>{type} - {message}</Text>
                    <View style={CSS.buttonsWrapper}>
                        <TouchableOpacity style={CSS.buttonText}>
                            <Text style={[CSS.reviewButton, { color: primary }]}>Ok</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={CSS.buttonText}>
                            <Text style={[CSS.reviewButton, { color: text }]}>No Thanks</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        ) : (
            <TouchableOpacity style={[CSS.wrapper]} onPress={null} key={title + index}>
                <IconB style={CSS.icon} name={icon} color={color} size={25} />
                <View style={CSS.infoWrapper}>
                    <Text style={[CSS.title, { color: textColor } ]}>{title}</Text>
                    <Text style={[CSS.message, { color: gray }]}>{type} - {message}</Text>
                    <Text style={CSS.time}>Today, 15:{index}5</Text>
                </View>
            </TouchableOpacity>
        )
    })
    
}

function Purchases() {

    const { white, text } = useTheme().colors

    const CSS = StyleSheet.create({
        navWrapper: {
            flexDirection: "row",
            width,
            alignItems: "center",
            height: 60
        },
        searchBar: {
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

        searchingFilters: {
            position: "absolute",
            bottom: 0,
            width,
            height: 60
        },
        chipWrapper: {
            height: 50,
            paddingHorizontal: 30,
            backgroundColor: text,
            borderRadius: 50,
            justifyContent: "center",
            alignItems: "center"
        },

        title: {
            fontSize: 18,
            fontWeight: "bold",
            marginHorizontal: 16,
            marginVertical: 20,
            color: text
        }

    })

    const previousShops = ["@KFC", "@Burger_King", "@Rocco_Mamas", "@Spur"]
    const [focused, isFocused] = useState(false)

    const translateY = useState(new Animated.Value(0))[0]

    useEffect(() => {

        if(!focused) animate(translateY, 0)
        if(focused) animate(translateY, 60)

    }, [focused])

    const newNot = (title, message, type, createdAt, read) => ({
        title,
        message,
        type,
        createdAt,
        read
    })

    const notifications = [
        newNot("Order 05 - @KFC", "Your order was received by KFC", "New order", new Date().toTimeString()),
        {
            type: "rating",
            title: "Khaya Thapelo",
            message: "Hi, i recently delivered a package to you, can you please rate my services, thank you",
            image: driver
        },
        newNot("Order 25 - @Burger_King", "Your order was received by Pizza Hut", "New order", new Date(-2).toTimeString()),
        {
            type: "review",
            title: "How was your order?",
            message: "KFC would like to know how your experience was"
        },
        newNot("Order 27 - @Pizza_Hut", "Your order was received by Burger King", "New order", new Date(-5).toTimeString()),
        newNot("Order 27 - @KFC", "Your order was received by Burger King", "New order", new Date(-5).toTimeString(), true),
        newNot("Order 27 - @KFC", "Your order was received by Burger King", "New order", new Date(-5).toTimeString(), true),
    ]

    return (
        <View style={{ flex: 1 }}>
            <View style={CSS.navWrapper}>
                <Pressable style={CSS.backButton}>
                    <IconB { ...{ name: "arrow-back-ios", color: text, size: 25}} />
                </Pressable>
                <View style={CSS.searchBar}>
                    <Icon name="search" color={text} style={{ marginHorizontal: 10}} size={25} />
                    <TextInput 
                        { ...{
                            placeholder: "Search Order",
                            onFocus: () => isFocused(true),
                            onBlur: () => isFocused(false)
                        }}
                    />
                </View>
            </View>
            <ScrollView {...{ showsHorizontalScrollIndicator: false, style: { flex: 1, backgroundColor: white }}}>
                <Text {...{ style: CSS.title }}>January 2020</Text>
                <Notifications notifications={notifications} />
                <View style={{ width, height: 70 }} />
            </ScrollView>
            <Animated.View { ...{ style: [CSS.searchingFilters, { transform: [{ translateY }]}]} }>
                <FlatList
                    {...{
                        data: previousShops,
                        keyExtractor: item => item,
                        horizontal: true,
                        showsHorizontalScrollIndicator: false,
                        renderItem: ({ item, index }) => {

                            let marginLeft = index === 0 ? 10 : 5;
                            let marginRight = index === previousShops.length - 1 ? 10 : 5
                            let margin = { marginLeft, marginRight }

                            let textCSS = { color: white, fontWeight: "bold"}

                            return (
                            <TouchableOpacity style={[CSS.chipWrapper, margin]}>
                                <Text style={textCSS}>
                                    <Icon name="filter" color={white} /> {item}
                                </Text>
                            </TouchableOpacity>
                        )}
                    }}
                />
            </Animated.View>
        </View>
    )
}

export default Purchases