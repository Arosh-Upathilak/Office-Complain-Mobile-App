import {
  View,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";
import React, { useContext} from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import { AppContext } from "@/context/appContext";
import Typo from "@/components/Typo";
import { spacingX, spacingY } from "@/constants/theme";
import Feather from "@expo/vector-icons/Feather";
import Button from "@/components/Button";
import { useRouter } from "expo-router";

const PasswordResetSuccess = () => {
  const { theme } = useContext(AppContext);
  const router = useRouter();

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
              padding: 16,
              borderRadius: 60,
              backgroundColor: "transparent",
              borderColor: "#00ff99",
              borderWidth: 2,
            }}
          >
            <View
              style={{
                backgroundColor: "#00ff99",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
                elevation: 6,
                borderRadius: 60,
                padding: 12,
              }}
            >
              <Feather name="check" size={52} color="black" />
            </View>
          </View>
          <Typo
            size={36}
            fontWeight="600"
            style={{ marginTop: 16, textAlign: "center" }}
            color={theme.text}
          >
            Password Reset {"\n"}
            Successful
          </Typo>
          <Typo
            style={{ textAlign: "center", marginTop: 12 }}
            color="#6b798c"
            size={16}
          >
            {" "}
            Your password has been updated. You{"\n"}
            can now log in to the <Typo color={"#01b9f7"}>Complaint & {"\n"}
            Status Tracking App </Typo> with your new {"\n"}
            credentials.
          </Typo>

          <View className="mt-6  w-full" style={{ gap: spacingY._15 }}>
            <Button style={{ marginTop: spacingY._10 }} onPress={()=>router.push("/(auth)")}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: spacingX._10,
                }}
              >
                <Typo size={20} color={theme.text}>
                  Back to Login
                </Typo>
              </View>
            </Button>
          </View>
        </ScrollView>
      </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

export default PasswordResetSuccess;
