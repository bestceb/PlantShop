
import React from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";



const MyInput = ({label, placeholder, onChangeText, secureTextEntry, type, icon, renderIcon, whenPressed,}) =>{
    return(
        <View style={myStyles.container}>
            <Text style={myStyles.text}>{label}</Text>
            <TextInput
                keyboardType={type}
                style={myStyles.style}
                placeholder={placeholder}
                secureTextEntry={secureTextEntry}
                onChangeText={onChangeText}
            />
            <TouchableOpacity onPress={whenPressed}>
                {
                renderIcon && icon  // Basically saying that if theres a prop called renderIcon in our TextInput, we should render the icon
                }
            </TouchableOpacity>
            
        </View>
    )
}





const myStyles = StyleSheet.create({


    container: {
        marginBottom: 14,
        marginLeft: 5,
        marginRight: 5,
        
    },

    text: {
        fontSize: 17,
        fontFamily: "semibold"
    },

    style: {
        marginTop: 6,
        fontSize: 17,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        paddingLeft: 15,
        paddingRight: 15,
        paddingTop: 14,
        paddingBottom: 14,
    }

});

export default MyInput;