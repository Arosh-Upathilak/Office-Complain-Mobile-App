import { View, Pressable } from 'react-native'
import React, { useContext } from 'react'
import Typo from './Typo'
import { AppContext } from '@/context/appContext';
import { StatusProps } from '@/constants/types';

const Status = ({item,active,onPress}:StatusProps) => {
    const { theme } = useContext(AppContext);
  return (
    <Pressable onPress={onPress}>
    <View style={{marginTop:10,paddingVertical:3,paddingHorizontal:10,borderWidth:1,borderRadius:80,backgroundColor: active ?"#258cf4" :"#1b2631",borderColor:active?"#258cf4" :"#d0c6c6" }}>
      <Typo color={active?theme.text:"#d0c6c6"}>{item}</Typo>
    </View>
    </Pressable>
  )
}

export default Status