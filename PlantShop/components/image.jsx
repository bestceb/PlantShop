
import React from "react";
import { Image, Text, TextInput, View, TouchableOpacity, } from "react-native";

const MyImage = ({source, style, whenPressed, Link}) =>{
    return(
        <View>
            <TouchableOpacity onPress={whenPressed}>
                <Image
                source={source}
                style={style}   // Very necessary if you want to give a style where you will export it to
                />
            </TouchableOpacity>
              
        </View>
      
    )
}







export default MyImage;
