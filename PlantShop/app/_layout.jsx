import { Stack } from "expo-router";
import {useFonts, } from "expo-font";



export default function RootLayout() {

const [loaded, error] = useFonts({
  'bold': require('../assets/fonts/static/ManropeBold.ttf'),
  'medium' : require('../assets/fonts/static/ManropeMedium.ttf'),
  'regular' : require('../assets/fonts/static/ManropeRegular.ttf'),
  'semibold' : require('../assets/fonts/static/ManropeSemiBold.ttf'),
})


  return (
  <Stack screenOptions={{headerShown: false}}>
      <Stack.Screen name="index"/>
      <Stack.Screen name="sign-up"/>
  </Stack>
  )
}
