import { useTheme } from "@react-navigation/native";
import React from "react"
import { TouchableOpacity, Dimensions, Text, StyleSheet } from "react-native";
const { width, height } = Dimensions.get("window")

export function FlatButton({ left, right, onPress }) {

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

    return (
        <TouchableOpacity style={CSS.wrapper} onPress={onPress} >
            {left && <Text style={[CSS.text, { color: white }]}>{left}</Text>}
            {right && <Text style={[CSS.text, { color: white }]}>{right}</Text>}
        </TouchableOpacity>
    )
}