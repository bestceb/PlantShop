import { TouchableOpacity, View, Text, StyleSheet } from "react-native";



const MyPrivacy = ({whenPressed, whenPressed1, greyText, text, greyText2, text2, whenPressed2, }) =>{

    return(

        <View style={styles.containerMain}>
            <TouchableOpacity onPress={whenPressed} style={styles.circle}></TouchableOpacity>
            
            <View style={styles.container1}>
                    
                    <Text style={styles.textStyle1} >{greyText}</Text>
                    <TouchableOpacity onPress={whenPressed1}> <Text style={styles.textStyle2}>{text}</Text></TouchableOpacity>
            </View>
             
            <View style={styles.container2}>
                    <Text style={styles.textStyle3}>{greyText2}</Text>
                    <TouchableOpacity onPress={whenPressed2}> <Text style={styles.textStyle4}>{text2}</Text></TouchableOpacity>
            </View>

    
        </View>
    )
}


const styles = StyleSheet.create({
    containerMain:{
        marginBottom: 40,
        bottom: 32
    },
    container1 :{
        flexDirection: "row",
        marginLeft: 15,
        //justifyContent: "space-around",
    },

    container2 : {
        flexDirection: "row",
        marginLeft: 22,
    },

    circle:{
        backgroundColor: "#f3ebebff",
        //orderWidth: 1,
        width: 20,
        height: 20,
        borderRadius: 10,
        //borderColor: "#ccc"
        position: "absolute",
        top: 11,
        right: 282,
    },

    textStyle1:{
        fontSize: 18,
        color: "#777777ff",
        marginLeft: 6,
        marginRight: 4,
    },

    textStyle2:{
        fontSize: 18,
        marginRight: 4,
    },

    textStyle3: {
        fontSize: 18,
        color: "#777777ff",
        marginRight: 4,
    },
        textStyle4:{
        fontSize: 18,
    },


});

export default MyPrivacy;