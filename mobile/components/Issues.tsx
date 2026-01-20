import { View, Text, Pressable } from "react-native";
import React from "react";
import Typo from "./Typo";
import { IssueStatus } from "../constants/types";
import { categoryIconConfig, IssueStatusColor } from "../constants/Icons";
import { ComplaintCategoryId } from "../constants/types";
import { IssueProps } from "../constants/types";
import { useRouter } from "expo-router";

const Issues: React.FC<IssueProps> = ({ item }) => {
  const IssueStatus = item.status;
  const ComplaintCategoryId = item.category;
  const IssueColor = IssueStatusColor[IssueStatus];
  const categoryIcon = categoryIconConfig[ComplaintCategoryId];
  const router = useRouter();

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/(screen)/(issue)/[id]",
          params: { id: item.id },
        })
      }
    >
      <View
        style={{
          borderRadius: 15,
          borderLeftColor: IssueColor.color,
          borderLeftWidth: 4,
          backgroundColor: "#1b2631",
          minHeight: 100,
          width: "auto",
          padding: 20,
        }}
      >
        <View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap:10
            }}>
              <categoryIcon.lib
                name={categoryIcon.name}
                size={20}
                color={IssueColor.color}
                style={{
                  padding: 10,
                  borderRadius: 10,
                  backgroundColor: IssueColor.bgColor,
                }}
              />
              <View>
                <Typo color={"#ffffff"} size={20} fontWeight={"600"}>
                  {item.title.slice(0, 12)}
                </Typo>
                <Typo size={15} color={"#8d9cb0"}>
                  {item.department.slice(0, 15)}
                </Typo>
              </View>
            </View>
            <View
              style={{
                padding: 8,
                borderRadius: 10,
                backgroundColor: IssueColor.bgColor,
                borderColor: IssueColor.color,
                borderWidth: 1,
              }}
            >
              <Typo color={IssueColor.color} fontWeight={"600"}>
                {IssueStatus}
              </Typo>
            </View>
          </View>
          <View
            style={{
              borderWidth: 0.5,
              borderColor: "#8d9cb0",
              marginVertical: 15,
            }}
          />
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Typo size={18} color={"#64748b"} fontWeight={"500"}>
              ID: {item.referenceId}
            </Typo>
            <Typo size={18} color={"#92a1b6"} fontWeight={"500"}>
              {item.date}
            </Typo>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default Issues;
