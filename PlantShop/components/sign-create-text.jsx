import { View, Text, StyleSheet } from "react-native";


const  SignCreateText = ({signCreate}) =>{
    return(
        <View>
            <Text style={myStyles.text}>{signCreate}</Text>
        </View>
    )
}


const myStyles = StyleSheet.create({
    text: {
        marginTop: 26,
        marginBottom: 22,
        color: "004643", 
        fontFamily: "medium", 
        fontSize: 24, 
        textAlign: "center",
        width: "auto"
    }
})


export default SignCreateText;