import { useTheme } from "@react-navigation/native";
import React, { useState } from "react"
import { Text, View, StyleSheet, Dimensions, TouchableOpacity, TextInput,
    ScrollView, Pressable, Animated
} from "react-native";

import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

import kotas2 from "./assets/kotaT.jpg"
import kotas3 from "./assets/kotasonweb.jpg"
import { FlatButton } from "./components/Buttons";

function animate(prop, toValue) {

    Animated.timing(prop, {
        toValue,
        duration: 200,
        useNativeDriver: true
    }).start()
}

function OrderItems({ navigate, toggleItem }) {

    const theme = useTheme()
    const { white, text, primary, gray } = theme.colors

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

    return cartItems.map(item => (
        <View style={CSS.cardWrapper} key={item.name}>
            <View style={CSS.infoWrapper}>
                <TouchableOpacity style={{ width: width - 90}} onPress={() => navigate("product view")}>
                    <Text style={CSS.cardTitle}>{item.name}</Text>
                    <Text>{item.description}</Text>
                    <Text style={CSS.price}>+ R{item.price}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={toggleItem} style={CSS.quantValue}>
                    <IconB name="close" size={25} color={white} />
                </TouchableOpacity>
            </View>
            <View style={CSS.devider} />
        </View>
    ))
}

function CheckOut({ navigation: { goBack, navigate }}) {

    const { primary, text, gray, white,
        dropBackground
    } = useTheme().colors

    const CSS = StyleSheet.create({
        orderWrapper: {
            borderTopRightRadius: 10,
            borderTopLeftRadius: 10,
            backgroundColor: white,
            paddingVertical: 20
        },
        navWrapper: {
            alignSelf: "center"
        },
        backButton: {
            height: 60,
            width: 60,
            justifyContent: "center",
            alignItems: "center"
        },
        headerWrapper: {
            marginHorizontal: 16,
        },
        title: {
            fontSize: 25,
            color: text,
            fontWeight: "bold"
        },
        dateText: {
            color: gray,
            fontSize: 14
        },
        orderInfo: {
            marginTop: 35,
            paddingBottom: 20
        },
        orderTitle: {
            marginHorizontal: 15,
            fontSize: 17,
            fontWeight: "bold",
            color: text
        },
        orderSubText: {
            marginHorizontal: 15,
            color: gray,
            fontSize: 14
        },
        section: {
            marginVertical: 10
        },
        inputField: {
            marginHorizontal: 13
        },
        bottomView: {
            height: 60,
            width,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: white
        },
        blocker: {
            width, height,
            position: "absolute",
            top: 0,
            left: 0,
            backgroundColor: dropBackground
        },
        totalsDrawer: {
            position: "absolute",
            bottom: 0,
            width,
            backgroundColor: white,
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            paddingTop: 10
        },
        drawerTitle: {
            paddingVertical: 20,
            fontSize: 18,
            fontWeight: "bold",
            marginHorizontal: 15,
            color: text
        },

        confirmDrop: {
            position: "absolute",
            bottom: 0,
            margin: 10,
            width: width - 20,
            paddingVertical: 20,
            paddingHorizontal: 16,
            borderRadius: 20,
            backgroundColor: white
        },
        dropButtons: {
            padding: 15
        },
        dropTItle: {
            fontSize: 16,
            fontWeight: "bold",
            color: text
        },
        dropItem: {
            paddingBottom: 5
        }
    })

    const translateY = useState(new Animated.Value(height))[0];
    const dropItem = useState(new Animated.Value(height))[0];
    const opacity = useState(new Animated.Value(0))[0];

    const [drawer, setDrawer] = useState(false)
    const [deleting, setDeleting] = useState(false)

    function toggle(component) {
        if(drawer) {
            animate(component, height)
            animate(opacity, 0)
            setTimeout(() => setDrawer(false), 200)
            return
        }
        setDrawer(true)
        animate(component, 0)
        animate(opacity, 1)
    }

    const toggleDrawer = () => { toggle(translateY) }
    const toggleItem = () => { setDeleting(!deleting); toggle(dropItem) }

    return (
        <View style={{ flex: 1, backgroundColor: text }}>
            <View style={CSS.navWrapper}>
                <TouchableOpacity style={CSS.backButton} onPress={() => goBack()}>
                    <IconB name="close" style={{ marginHorizontal: 16 }} size={25} color={white}  />
                </TouchableOpacity>
            </View>
            <ScrollView style={CSS.orderWrapper}>
                <View style={CSS.headerWrapper}>
                    <Text style={CSS.title}>Check Out</Text>
                    <Text style={CSS.dateText}>30 January 2020, 15:36</Text>
                </View>
                <View style={CSS.orderInfo}>
                    <OrderItems navigate={navigate} toggleItem={toggleItem} />
                    <TouchableOpacity onPress={() => navigate("Drop Points", { select: true/* take all ids */ })} style={CSS.section}>
                        <Text style={CSS.orderTitle}>Delivery Address</Text>
                        <Text style={CSS.orderSubText}>The angel street, Dzindi, Limpopo</Text>
                        <Text style={[CSS.orderSubText, { color: primary, marginTop: 20 }]}>Change Address</Text>
                    </TouchableOpacity>
                    <View style={CSS.section}>
                        <Text style={CSS.orderTitle}>Instruction to driver</Text>
                        <TextInput style={CSS.inputField} placeholder="Give your driver special instructions" />
                    </View>
                    <View style={{ paddingBottom: 30 }}>
                        <TotalItem title="Urgency" value="ASAP" />
                        <TouchableOpacity>
                            <Text style={[CSS.orderSubText, { color: primary, marginTop: 5 }]}>Update Urgency</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
            <View style={CSS.bottomView}>
                <FlatButton left="Confirm Order" right="R41.00" onPress={toggleDrawer} />
            </View>
            {drawer && <Animated.View style={[CSS.blocker, { opacity }]}>
                <Pressable style={{ width, height }} onPress={deleting ? toggleItem : toggleDrawer} />
            </Animated.View>}
            <Animated.View style={[CSS.totalsDrawer, { transform: [{ translateY }] }]}>
                <Text style={CSS.drawerTitle}>Order Totals</Text>
                <TotalItem title="SubTotal" value="R30.00" />
                <TotalItem title="Service Fee" value="R2.00" />
                <TotalItem title="Delivery Fee" value="R5.00" />
                <TotalItem title="Tax" value="R4.00" />
                <FlatButton left="Pay & Submit" right="R41.00" />
            </Animated.View>
            <Animated.View style={[CSS.confirmDrop, { transform: [{ translateY: dropItem }]}]}>
                <Text style={CSS.dropTItle}>Are you sure?</Text>
                <Text style={CSS.dropItem}>Droping Kalawa Serve Me?</Text>
                <View style={{ flexDirection: "row", alignSelf: "flex-end"}}>
                    <TouchableOpacity style={CSS.dropButtons}>
                        <Text style={{ color: primary, fontWeight: "500" }}>Yes</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={toggleItem} style={CSS.dropButtons}>
                        <Text style={{ color: "red", fontWeight: "500" }}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>
        </View>
    )
}

export function TotalItem({ title, value }) {

    const { text } = useTheme().colors

    return (
        <View style={{
            flexDirection: "row",
            width,
            justifyContent: "space-between",
            height: 50,
            alignItems: "center"
        }}>
            <Text style={{
                fontSize: 15,
                margin: 16,
                color: text
            }}>{title}</Text>
            <Text style={{
                fontSize: 15,
                margin: 16,
                fontWeight: "bold",
                color: text
            }}>{value}</Text>
        </View>
    )
}

export default CheckOut;