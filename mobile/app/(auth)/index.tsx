import {
  View,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Pressable,
  Alert,
} from "react-native";
import React, { useContext, useState } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import { AppContext } from "@/context/appContext";
import Typo from "@/components/Typo";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Input from "@/components/Input";
import { spacingX, spacingY } from "@/constants/theme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Entypo from "@expo/vector-icons/Entypo";
import Button from "@/components/Button";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useRouter } from "expo-router";

const SignIn = () => {
  const { theme } = useContext(AppContext);
  const router = useRouter();
  //const [loading,setLoading] = useState(false);
  const [formData,setFormData] = useState({
    email:"",
    password:""
  })

  const onChangeText = (field:"email"|"password",value:string)=>{
      setFormData((prev)=>({...prev,[field]:value}))
  }
  const onSubmit = ()=>{
    if (!formData.email || !formData.password){
      Alert.alert("Login", "Please fill all the fields");
      router.replace("/(screen)")
    }
    console.log(formData)
  }
  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScreenWrapper>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 16,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View
            style={{
              backgroundColor: "#1a2632",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 6,
              elevation: 6,
            }}
            className="p-6 rounded-2xl"
          >
            <FontAwesome6 name="people-group" size={48} color="#258cf4" />
          </View>
          <Typo
            size={36}
            fontWeight="600"
            style={{ marginTop: 16 }}
            color={theme.text}
          >
            Citizen Connect
          </Typo>
          <Typo
            style={{ textAlign: "center", marginTop: 12 }}
            color="#6b798c"
            size={16}
          >
            {" "}
            Secure Complaint & Status Tracking Portal.{"\n"} Access your
            dashboard{"\n"} safely.{" "}
          </Typo>

          <View className="mt-6  w-full" style={{ gap: spacingY._15 }}>
            <View style={{ gap: spacingY._10 }}>
              <Typo
                style={{ textAlign: "left" }}
                color={theme.text}
                size={18}
                fontWeight={"600"}
              >
                Official Email
              </Typo>
              <Input
                icon={<MaterialIcons name="email" size={24} color="#94a3b8" />}
                placeholder="Enter the Email"
                value={formData.email}
                onChangeText={(text)=>onChangeText("email",text)}
              />
            </View>
            <View style={{ gap: spacingY._10 }}>
              <Typo
                style={{ textAlign: "left" }}
                color={theme.text}
                size={18}
                fontWeight={"600"}
              >
                Password
              </Typo>
              <Input
                icon={<Entypo name="lock" size={24} color="#94a3b8" />}
                placeholder="Enter the Password"
                secureTextEntry
                value={formData.password}
                onChangeText={(text)=>onChangeText("password",text)}
              />
            </View>
            <Button style={{ marginTop: spacingY._10 }} onPress={onSubmit}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: spacingX._10,
                }}
              >
                <Typo size={20} color={theme.text}>
                  Login Securely
                </Typo>
                <AntDesign name="arrow-right" size={24} color={theme.text} />
              </View>
            </Button>
          </View>

          <View className="w-full"
            style={{ marginTop: spacingY._30, flexDirection:"row", justifyContent:"space-between", alignContent:"center"}}
          >
            <Pressable onPress={()=>router.push("/(auth)/forgotPassword")}>
              <Typo size={18} color="#94a3b8" fontWeight={"600"}>Forgot Password?</Typo>
            </Pressable>
            <Pressable onPress={()=>router.push("/(auth)/signup")}>
              <Typo size={18} color="#258cf4" fontWeight={"600"}>Create Account</Typo>
            </Pressable>
          </View>


        </ScrollView>
      </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

export default SignIn;
