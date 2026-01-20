import { View, Image, ScrollView } from "react-native";
import React, { useContext, useState } from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { AppContext } from "@/context/appContext";
import Typo from "./Typo";
import Status from "./Status";
import Issues from "./Issues";

const Header = () => {
  const { theme, notificationCount } = useContext(AppContext);
  const [issues, setIssues] = useState<number>(1);
  const issueType = ["All", "Pending", "In Progress", "Solved"] as const;
  type issueTypeFilter = typeof issueType[number];
  const [issueActive, setIssueActive] = useState<issueTypeFilter>("All");

  return (
    <View style={{ paddingHorizontal: 16 }}>
      <View>
        {/*header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Image
              source={require("@/assets/images/user.png")}
              style={{ width: 50, height: 50, borderRadius: 30 }}
            />
            <View>
              <Typo size={18} color={"#B2BEB5"}>
                Welcome Back
              </Typo>
              <Typo size={22} color={theme.text}>
                Alex Morgan
              </Typo>
            </View>
          </View>
          <View>
            {notificationCount > 0 && (
              <View
                style={{
                  width: 15,
                  height: 15,
                  borderRadius: 15,
                  backgroundColor: "#ff0000",
                  position: "absolute",
                  right: 1,
                  top: -2,
                  zIndex: 10,
                }}
              />
            )}
            <FontAwesome name="bell" size={30} color={theme.text} />
          </View>
        </View>
        {/*DashBord*/}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Typo size={30} color={theme.text} fontWeight={"600"}>
            Dashboard
          </Typo>
          <Typo color={"#258cf4"}>{issues} Active issues</Typo>
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          flexDirection: "row",
          gap: 10,
          paddingVertical: 2,
          paddingBottom:20
        }}
      >
        {issueType.map((item, index) => (
          <Status
            key={index}
            item={item}
            active={issueActive === item}
            onPress={() => setIssueActive(item)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default Header;
