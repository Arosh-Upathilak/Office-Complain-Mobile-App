import React from "react";
import { Stack } from "expo-router";

const Authlayout = () => {
  return (
    <Stack screenOptions={{headerShown:false}}>
      <Stack.Screen name="index" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="forgotPassword" />
      <Stack.Screen name="resetPassword" />
      <Stack.Screen name="passwordResetSuccess" />
    </Stack>
  );
};

export default Authlayout;
