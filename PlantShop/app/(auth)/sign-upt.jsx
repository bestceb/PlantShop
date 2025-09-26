
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";   //Enables us to navigate

//import MyImage from "../components/image";

const SignUp = () =>{
    return(
        <SafeAreaView style={myStyle.container}>
            <Text>VEry GooD</Text>
            <View>
                <MyImage
               //source={require('../assets/images/pshop-logo.png')}
                />
            </View>

        </SafeAreaView>
    )
}



const myStyle = StyleSheet.create({
    container:{
        paddingHorizontal: 30,
    }
})


//export default SignUp;