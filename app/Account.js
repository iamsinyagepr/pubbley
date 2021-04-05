import React, { useEffect } from "react"
import { View, Text, ImageBackground, StyleSheet, Dimensions, Animated, TextInput, 
    TouchableOpacity, 
    Pressable
} from "react-native"

import user from "./assets/user.png"

import { FlatButton } from './components/Buttons';
import Icon from "react-native-vector-icons/Feather"
import IconB from "react-native-vector-icons/MaterialIcons"
import { useTheme } from "@react-navigation/native";
import { useState } from "react";

const { width, height } = Dimensions.get("window")

function animate(prop, toValue) {

    Animated.timing(prop, {
        toValue,
        duration: 200,
        useNativeDriver: true
    }).start()
    
}

export function Input(props) {

    const { primary, text, gray } = props.theme || useTheme().colors

    const CSS = StyleSheet.create({
        wrapper: {
            position: "relative",
            paddingTop: 10,
            justifyContent: "center",
            flexDirection: "column",
            marginVertical: 5,
            marginHorizontal: 16
        },
        label: {
            color: props?.value ? primary : gray,
            position: "absolute",
            bottom: 15
        },
        input: {
            borderBottomColor: primary,
            borderBottomWidth: 1
        }
    })

    const translateY = useState(new Animated.Value(props?.value ? -30 : 0))[0]

    function focus() {
        animate(translateY, -30)
    }

    function blur() {
        if(!props.value) animate(translateY, 0)
    }

    return (
        <View style={CSS.wrapper}>
            <Animated.Text style={[CSS.label, { transform: [{ translateY }] }]}>{props.label}</Animated.Text>
            <TextInput 
                style={CSS.input} 
                onFocus={focus}
                onBlur={blur}
                autoFocus
                value={props.value}
                onChangeText={props.onChangeText}
                />
        </View>
    )
}

function Field(props) {

    const { primary, text, gray } = useTheme().colors

    const CSS = StyleSheet.create({
        wrapper: {
            position: "relative",
            paddingTop: 10,
            justifyContent: "center",
            flexDirection: "column",
            marginVertical: 5,
            height: 60
        },
        label: {
            color: props.input.value ? primary : gray,
            position: "absolute",
            bottom: 15,
            fontSize: props.input.value ? 12 : 14
        },
        input: {
            borderBottomColor: gray,
            borderBottomWidth: 1,
            paddingVertical: 13
        },
        value: {
            top: 15
        }
    })

    const translateY = useState(new Animated.Value(props.input.value ? -30 : 0))[0]

    useEffect(() => {

        if(props.input.value) {
            animate(translateY, -30)
        } else {
            animate(translateY, 0)
        }

    }, [props.input.value])

    return (
        <TouchableOpacity  onPress={props.pressed} style={CSS.wrapper}>
            <Animated.Text style={[CSS.label, { transform: [{ translateY }] }]}>{props.label}</Animated.Text>
            <Text style={CSS.value}>{props.input.value}</Text>
            <View 
                style={CSS.input}
                />
        </TouchableOpacity>
    )
}

function Account({ navigation: { goBack }}) {

    const { white, dropBackground, text, primary } = useTheme().colors

    const CSS = StyleSheet.create({
        header: {
            width,
            height: 260,
            position: "relative"
        },
        backButton: {
            height: 60,
            width: 60,
            justifyContent: "center",
            alignItems: "center"
        },
        topNav: {
            height: 60,
            alignItems: "center",
            flexDirection: "row"
        },
        blocker: {
            position: "absolute",
            width,
            height: height * 0.4,
            backgroundColor: dropBackground
        },
        headerInfo: {
            position: "absolute",
            bottom: 30,
            marginHorizontal: 16
        },
        username: {
            fontSize: 25,
            fontWeight: "bold",
            color: white
        },
        location: {
            color: white,
            fontSize: 15
        },

        itemsBackground: {
            position: "absolute",
            top: 250,
            width,
            height,
            backgroundColor: white,
            borderTopLeftRadius: 10, 
            borderTopRightRadius: 10
        },
        title: {
            fontSize: 18,
            fontWeight: "bold",
            paddingTop: 20,
            paddingBottom: 10,
            color: text
        },

        formWrapper: {
            position: "absolute",
            top: 60,
            height: height - 90,
        },
        whiteSpace: {
            width,
            height: 200
        },
        
        editinput: {
            position: "absolute",
            bottom: 0,
            width,
            height: 170,
            backgroundColor: white,
            borderTopLeftRadius: 10, 
            borderTopRightRadius: 10,
            paddingBottom: 20,
            paddingTop: 30
        },
        editBlocker: {
            width, height,
            backgroundColor: dropBackground,
            position: "absolute",
            top: 0
        },
        saveChanges: {
            fontSize: 16,
            textAlign: "right",
            margin: 16,
            color: primary,
            fontWeight: "500"
        },
        saveButton: {
            height: 60,
            justifyContent: "center",
            alignItems: "center"
        }
    })

    const scrollY = useState(new Animated.Value(0))[0]

    const scrolling = Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY }} }],
        { useNativeDriver: true }
    )

    const translateY = scrollY.interpolate({
        inputRange: [ 0, 190, height * height ],
        outputRange: [ 0, -190, -190 ]
    })
    const translateText = scrollY.interpolate({
        inputRange: [ 0, 190, height * height ],
        outputRange: [ 0, -190, -190 ]
    })

    const opacityHeader = scrollY.interpolate({
        inputRange: [0, 150, height * height],
        outputRange: [1, 0, 0]
    })

    const [input, setInput] = useState(null)
    const opacity = useState(new Animated.Value(0))[0]
    const translateInput = useState(new Animated.Value(height))[0]

    function toggleInput(Values) {
        if(input) {
            animate(opacity, 0)
            animate(translateInput, height)
            setTimeout(() => setInput(null), 200)
            return
        }

        setInput(Values)
        animate(opacity, 1)
        animate(translateInput, 0)
    }

    const [username, setUserName] = useState("@")
    const [fullNames, setFullNames] = useState("")
    
    const userNames = [
        {
            label: "Username",
            value: username,
            onChangeText: setUserName
        },
        {
            label: "Full Names",
            value: fullNames,
            onChangeText: setFullNames
        },
    ]
    
    const [phone, setPhone] = useState("")
    const [phone2, setPhone2] = useState("")
    const [email, setEmail] = useState("")

    const Contacts = [
        {
            label: "Phone",
            value: phone,
            onChangeText: setPhone
        },
        {
            label: "Phone 2",
            value: phone2,
            onChangeText: setPhone2
        },
        {
            label: "Email",
            value: email,
            onChangeText: setEmail
        }
    ]

    return (
        <View style={{ flex: 1 }}>
            <ImageBackground style={CSS.header} source={user}>
                <View style={CSS.blocker} />
                <View style={CSS.topNav}>
                    <TouchableOpacity style={CSS.backButton} onPress={goBack}>
                        <IconB name="arrow-back-ios" color={white} size={25} />
                    </TouchableOpacity>
                </View>
                <Animated.View pointerEvents="none" style={[CSS.headerInfo,
                    { transform: [{ translateY: translateText }], opacity: opacityHeader}
                ]}>
                    <Text style={CSS.username}>@Thando_Madikita</Text>
                    <Text style={CSS.location}><Icon name="map-pin" color={white} /> thohoyandou, South Africa</Text>
                </Animated.View>
            </ImageBackground>
            <Animated.View style={[CSS.itemsBackground, { transform: [{ translateY }] }]} />
            <View style={CSS.formWrapper}>
                <Animated.ScrollView
                    style={{ marginHorizontal: 16 }}
                    onScroll={scrolling}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={CSS.whiteSpace} />
                    <Text style={CSS.title}>About Me</Text>
                    {userNames.map((item) => (
                        <Field
                            key={item.label}
                            label={item.label}
                            pressed={() => toggleInput(item)}
                            input={item} />
                    ))}
                    <Text style={CSS.title}>My Contacts</Text>
                    {Contacts.map((item) => (
                        <Field
                            key={item.label}
                            label={item.label}
                            pressed={() => toggleInput(item)}
                            input={item} />
                    ))}
                    <View style={{ width, height: 30}} />
                </Animated.ScrollView>
                <View style={CSS.saveButton}>
                    <FlatButton left="Save Changes & Go Back" />
                </View>
            </View>
            {input && <Animated.View style={[CSS.editBlocker, { opacity }]} >
                        <Pressable style={{ width, height}} onPress={toggleInput} />
            </Animated.View>    
            }
            {input && <Animated.View style={[CSS.editinput, { transform: [{ translateY: translateInput }]}]} >
                {userNames.map((field) => field.label === input.label && (
                    <Input key={input.label} { ...field } />
                ))}
                {Contacts.map((field) => field.label === input.label && (
                    <Input key={input.label} { ...field } />
                ))}
                <TouchableOpacity onPress={toggleInput}>
                    <Text style={CSS.saveChanges}>Done</Text>
                </TouchableOpacity>
            </Animated.View>}
        </View>
    )
}

export default Account