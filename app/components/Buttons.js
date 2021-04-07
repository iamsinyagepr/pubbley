import { useTheme } from "@react-navigation/native";
import React from "react"
import { TouchableOpacity, Dimensions, Text, StyleSheet, View } from "react-native";

import Icon from "react-native-vector-icons/Feather"

const { width } = Dimensions.get("window")

export function FlatButton({ left, right, onPress, icon }) {

    const theme = useTheme()
    const { text, white } = theme.colors

    const CSS = StyleSheet.create({
        wrapper: {
            width: width - 20,
            marginHorizontal: 10,
            backgroundColor: text,
            marginVertical: 20,
            flexDirection: "row",
            justifyContent: right ? "space-between" : "center",
            height: 55,
            alignItems: "center",
            borderRadius: 50
        },
        text: {
            fontSize: 16,
            fontWeight: "bold",
            marginHorizontal: 15
        }
    })

    const Button = onPress ? TouchableOpacity : View

    return (
        <Button style={CSS.wrapper} onPress={onPress}>
            <Text style={[CSS.text, { color: white }]}>
             {icon && <Icon name={icon} size={16} color={white} />} {left}
            </Text>
            {right && <Text style={[CSS.text, { color: white }]}>{right}</Text>}
        </Button>
    )
}