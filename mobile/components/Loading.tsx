import { View,  ActivityIndicatorProps, ActivityIndicator } from 'react-native'
import React from 'react'

const Loading = ({size='large',color}:ActivityIndicatorProps) => {
  return (
    <View>
      <ActivityIndicator size={size} color={color}/>
    </View>
  )
}

export default Loading