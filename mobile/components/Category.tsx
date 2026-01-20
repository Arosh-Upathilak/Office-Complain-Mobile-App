import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { CategoryProps } from '@/constants/types'
import Typo from './Typo'

const Category = ({category,active,onPress}:CategoryProps) => {
  return (
    <Pressable onPress={onPress}>
    <View style={{paddingHorizontal:5,paddingVertical:10,flexDirection:"column",alignItems:"center",borderWidth:1,borderRadius:10,backgroundColor:active?"#258cf4":"#1a2633",borderColor:active?"#258cf4":"#303b46"}}>
        <category.lib name={category.name} size={20} color={active? "#ffffff" :"#94a3b8"}/>
        <Typo color={active? "#ffffff" :"#94a3b8"} fontWeight={"500"} size={12}>{(category.heading).slice(0,8)}</Typo>
    </View>
    </Pressable>
  )
}

export default Category