import { Stack } from "expo-router";
import "../global.css";
import { AppContextProvider } from "@/context/appContext";


const ScreenLayout = ()=>{
  return(
    <Stack screenOptions={{headerShown:false}}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(screen)"/>
      <Stack.Screen name="(createIssue)"/>
      <Stack.Screen name="(sendLocation)"/>
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <AppContextProvider>
      <ScreenLayout/> 
    </AppContextProvider>
  )
}
