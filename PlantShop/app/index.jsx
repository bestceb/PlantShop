import { Text, View, Image, StyleSheet, TextInput, Linking, Dimensions, ImageBackground, Pressable, Touchable, TouchableOpacity, TouchableWithoutFeedback } from "react-native";

import { Colors } from "react-native/Libraries/NewAppScreen";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
//import { Background } from "@react-navigation/elements";

//HOOKS
import { useState, } from "react";

import { Feather } from "@expo/vector-icons"; //  Importing the "eye" icon


// Reusable Components
import MyImage        from "../components/image";
import SignCreateText from "../components/sign-create-text";
import MyInput        from "../components/input-text";
import MyPrivacy      from "../components/privacy";
import MyButton       from "../components/button";



const {width, height} = Dimensions.get('screen')


export default function Index() {

  const localImage = require("../assets/images/pshop-logo.png");
  const fIcon1 = <Feather name="eye-off" size={24} color="#777777ff" bottom={37} left={272} />;
  const fIcon2 = <Feather name="eye" size={24} color="#777777ff" bottom={37} left={272} />

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  //const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);



  return (

    <SafeAreaView
                  style={myStyle.backgroundStyle} >

      <View>
        <MyImage
        source={localImage}
        style={myStyle.logo}
        />
      </View>


      <View>
        <SignCreateText signCreate={"Sign in to your account"}/>
      </View>
      

      <View style={myStyle.inputStyle}>
        <MyInput
          label={"Email Address"}
          type={'email-address'}
          placeholder={"Enter your email address"}
          onChangeText={email}
        />
      </View>

      
      <View style={myStyle.inputStyle}>
          <MyInput
          //renderIcon icon={fIcon1} //Using the "eye" icon
              secureTextEntry={!passwordVisible}

              whenPressed={() =>{
                setPasswordVisible(!passwordVisible);
              }}
              renderIcon icon={passwordVisible ? fIcon1 : fIcon2}

              label={"Password"}
              placeholder={"Enter your password"}
              onChangeText={(password) =>{ 
                setPassword(password);
              }}
          />
      </View>



      <View>
          <TouchableOpacity>
            <Text style={myStyle.text}>Forgot password?</Text>
          </TouchableOpacity>
      </View>


      <View>
        <MyPrivacy 
            whenPressed={()=>{}}
            greyText={"I've read and agreed to"}
            whenPressed1={()=>{}}
            
            text={"User Agreement"}

            greyText2={"and"}

            whenPressed2={()=>{}}
            text2={"Privacy Policy"}
        />
      </View>


      <View style={{width: "100%", bottom: 32}}>
            <MyButton
            whenPressed={() =>{}}
            buttonText={"Sign in"}
            />
      </View>


      <View>
        <Text style={myStyle.text2} >other way to sign in</Text>
      </View>




      <View style={{flexDirection: "row",bottom:31}}>
        <MyImage whenPressed={()=>{Linking.openURL('https://accounts.google.com')}} style={myStyle.imageStyle} source={require('../assets/images/google-icon.png')} />

        <MyImage whenPressed={()=>{Linking.openURL('https://m.facebook.com')}} style={myStyle.imageStyle} source={require('../assets/images/facebook-icon.png')}/>
      </View>

      <View style={{flexDirection: "row"}}>
        <Text style={myStyle.text2}>Don't have an account?</Text>

        <TouchableOpacity onPress={() =>{
          router.push("sign-up")
        }}>
          <Text style={{marginLeft: 3, fontFamily: "semibold", bottom: 31}}>Create an Account</Text>
        </TouchableOpacity>
      </View>
      


    </SafeAreaView>





  );
}


const myStyle = StyleSheet.create({
  backgroundStyle : {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: width*.05,
    backgroundColor: "white",
    marginTop: 26,
  },

  logo : {
    width: 103,
    height: 81,
  },
  
  inputStyle: {
    width: "100%",
},

text : {
  fontSize: 16,
  fontFamily: "medium",
  color: "#777777ff",
  left: 102,
  marginBottom: 24,
  width: "auto",
  bottom: 30,
},

imageStyle:{
  marginTop: height*.012,
  height: height*.06,
  width: width*.134,
  marginRight: 4,
  marginLeft: 4,
  marginBottom: 40,

},

text2:{
  fontSize: 14,
  fontFamily: "regular",
  color: "#777777ff",
  marginBottom: 4,
  bottom: 31
}


})