import { FlatList, Pressable, View } from "react-native";
import React, { useCallback, useState } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import Header from "@/components/Header";
import { issuesData } from "@/constants/data";
import Issues from "@/components/Issues";
import { Issue } from "@/constants/types";
import Loading from "@/components/Loading";
import Entypo from '@expo/vector-icons/Entypo';
import { useRouter } from "expo-router";

const ScreenIndex = () => {
  const [refresh, setRefresh] = useState(false);
  const router = useRouter();

  const onRefresh = useCallback(() => {
    setRefresh(true);
    const refrehTime = setTimeout(() => {
      setRefresh(false);
    }, 1500);

    return () => clearTimeout(refrehTime);
  }, []);
  return (
    <ScreenWrapper>
      <FlatList<Issue>
        data={refresh?[]:issuesData}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
            <Issues item={item} />
          </View>
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <Header />
            {refresh && <Loading />}
          </View>
        }
        contentContainerStyle={{ paddingBottom: 70 }}
        showsVerticalScrollIndicator={false}
        refreshing={refresh}
        onRefresh={onRefresh}
      />
      <Pressable onPress={()=>router.push("/(createIssue)/")} style={{
        position:"absolute",
        bottom:100,
        right:10,
        padding:10,
        borderRadius:40,
        backgroundColor:"#258cf4",
        elevation: 6, 
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,

      }}>
        <Entypo name="plus" size={30} color="#ffffff" />
      </Pressable>
      
    </ScreenWrapper>
  );
};

export default ScreenIndex;
