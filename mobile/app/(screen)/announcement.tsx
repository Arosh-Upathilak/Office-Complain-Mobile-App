import { View, Text } from "react-native";
import React, { useContext, useEffect } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import { AppContext } from "@/context/appContext";

const Announcement = () => {
  const { setNotificationCount } = useContext(AppContext);
  useEffect(() => {
    setNotificationCount(0);
  }, []);

  return (
    <ScreenWrapper>
      <View>
        <Text>Announcement</Text>
      </View>
    </ScreenWrapper>
  );
};

export default Announcement;
