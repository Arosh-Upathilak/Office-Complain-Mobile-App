import { View, Text } from 'react-native'
import React from 'react'
import { useLocalSearchParams, router } from "expo-router";
import ScreenWrapper from '@/components/ScreenWrapper';

const IssueId = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <ScreenWrapper>
    <View>
      <Text>Issue id: {id}</Text>
    </View>
    </ScreenWrapper>
  )
}

export default IssueId
