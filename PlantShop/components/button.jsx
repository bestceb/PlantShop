
import {TouchableOpacity, Text, StyleSheet } from "react-native";

const MyButton = ({buttonText, whenPressed}) =>{

    return(
        <TouchableOpacity onPress={whenPressed} style={styles.buttonStyle}>
            <Text style={styles.text}>{buttonText}</Text>
        </TouchableOpacity>
    )
}


const styles = StyleSheet.create ({
    buttonStyle: {
        backgroundColor: "#444141ff",
        borderRadius: 25,
        padding: 14,
        marginLeft: 5,
        marginRight: 5,
        marginBottom: 15,
    },

    text:{
        color: "white",
        textAlign: "center",
        fontFamily: "medium",
        fontSize: 16,
    }
});


export default MyButton;