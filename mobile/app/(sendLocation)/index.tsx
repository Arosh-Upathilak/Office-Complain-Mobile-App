import { View, Text, Pressable } from "react-native";
import React from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import Input from "@/components/Input";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import LocationPicker from "@/components/LocationPicker";

const SendLocation = () => {
  const router = useRouter();
  return (
   
      <View style={{flex:1}}>
         <LocationPicker />
        <View style={{flexDirection:"row", paddingHorizontal:5,alignItems:"center",justifyContent:"space-between"}}>
          <Pressable onPress={() => router.back()}>
            <Feather name="arrow-left" size={30} color="#ffffff" />
          </Pressable>
          <Input icon={<FontAwesome name="search" size={25} color="#9ca3af" />} placeholder="Search address or landmark..." righticon={<FontAwesome name="microphone" size={25} color="#9ca3af"/>} inputStyle={{maxWidth:250}}/>
        </View>
      </View>
  );
};

export default SendLocation;
