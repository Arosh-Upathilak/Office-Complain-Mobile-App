import {
  View,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
} from "react-native";
import React, { useContext, useState } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import { AppContext } from "@/context/appContext";
import Typo from "@/components/Typo";
import Input from "@/components/Input";
import { spacingX, spacingY } from "@/constants/theme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Button from "@/components/Button";
import { useRouter } from "expo-router";
import BackButton from "@/components/BackButton";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const ForgotPassword = () => {
  const { theme } = useContext(AppContext);
  const router = useRouter();
  //const [loading,setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const onSubmit = () => {
    
    if (!email) {
      router.push("/(auth)/passwordResetSuccess")
      Alert.alert("ForgotPassword", "Please enter the email");
    }
    console.log(email);
  };
  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScreenWrapper>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            alignItems: "flex-start",
            paddingHorizontal: 16,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <BackButton onPress={() => router.back()} />
          <Typo
            size={36}
            fontWeight="600"
            style={{ marginTop: 16 }}
            color={theme.text}
          >
            Forgot Password?
          </Typo>
          <Typo
            style={{ textAlign: "left", marginTop: 12 }}
            color="#6b798c"
            size={16}
          >
            {" "}
            Enter your email address below and well send{"\n"}
            you a link to reset your password,
          </Typo>

          <View className="mt-6  w-full" style={{ gap: spacingY._15 }}>
            <View style={{ gap: spacingY._10 }}>
              <Typo
                style={{ textAlign: "left" }}
                color={theme.text}
                size={18}
                fontWeight={"600"}
              >
                Recovery Email
              </Typo>
              <Input
                icon={<MaterialIcons name="email" size={24} color="#94a3b8" />}
                placeholder="Enter the Email"
                value={email}
                onChangeText={(text) => setEmail(text)}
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
                  Send Resend Link
                </Typo>
                <MaterialCommunityIcons name="send" size={24} color={theme.text}/>
              </View>
            </Button>
          </View>
        </ScrollView>
      </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

export default ForgotPassword;
