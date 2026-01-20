import { View, Text, Pressable, ScrollView, FlatList, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import React, { useState } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import { Stack, useRouter } from "expo-router";
import Feather from "@expo/vector-icons/Feather";
import Typo from "@/components/Typo";
import { categoryIconConfig } from "@/constants/Icons";
import Category from "@/components/Category";
import Input from "@/components/Input";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';


const CreateIssue = () => {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string | null>(
    "sanitation",
  );
  const categoryIconConfigList = Object.values(categoryIconConfig);
  

  return (
    <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
    <ScreenWrapper>
      <View>
        <View
          style={{
            paddingHorizontal: 16,
            flexDirection: "row",
            alignItems: "center",
            gap: 50,
          }}
        >
          <Pressable onPress={() => router.back()}>
            <Feather name="arrow-left" size={30} color="#ffffff" />
          </Pressable>
          <Typo size={30} fontWeight={"500"} color="#ffffff">
            New Complaint
          </Typo>
        </View>
        <View
          style={{ borderWidth: 0.5, borderColor: "#8d9cb0", marginTop: 10 }}
        />
        <ScrollView
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{}}
        >
          <View style={{ padding: 16 }}>
            <View>
              <Typo color="#b2b4b8" size={20} fontWeight={"600"}>
                COMPLAINT CATEGORY
              </Typo>
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  marginVertical: 20,
                }}
              >
                {categoryIconConfigList.map((item) => (
                  <View style={{ width: "25%", padding: 5 }} key={item.id}>
                    <Category
                      category={item}
                      key={item.id}
                      active={activeCategory === item.id}
                      onPress={() => setActiveCategory(item.id)}
                    />
                  </View>
                ))}
              </View>
            </View>
            <View style={{gap:20}}>
              <Typo color="#b2b4b8" size={20} fontWeight={"600"}>INCIDENT DETAILS</Typo>
              <Input placeholder="Subject Title (e.g. Broken Pipe)" icon={<Feather name="type" size={25} color="#9ca3af" />}/>
              <Input icon={<Feather name="file-text" size={25} color="#9ca3af" />} placeholder="Describe the incident in detail..." multiline textAlignVertical="top" inputStyle={{minHeight: 100}}/>
              <Input icon={<FontAwesome6 name="location-crosshairs" size={25} color="#9ca3af" />} placeholder="Select your location ..." righticon={<Feather name="map" size={22} color="#3b82f6" />} editable={false} onPress={()=>router.push("/(sendLocation)/")}/>
            </View>
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

export default CreateIssue;
