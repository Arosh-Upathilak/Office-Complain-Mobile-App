import { View, TextInput, Pressable } from 'react-native'
import React, { useContext, useState } from 'react'
import { InputProps } from '@/constants/types'
import { spacingX } from '@/constants/theme'
import { AppContext } from '@/context/appContext'

const Input = (props:InputProps) => {
    const [isFocused,setIsFocused] = useState(false);
    const { theme } = useContext(AppContext);
  return (
    <View className='flex-row items-center justify-center border border-[#334155] px-3 py-1 rounded-lg' style={[{backgroundColor:"#1a2632",gap:spacingX._3},isFocused && {borderColor:"#749cc4"}]}>
        {props.icon && props.icon}
      <TextInput className="flex-1 " style={[props.inputStyle,{fontSize:18,color:theme.text}]} placeholderTextColor={"#94a3b8"}  {...props} onFocus={()=>setIsFocused(true)} onBlur={()=>setIsFocused(false)}/>
        <Pressable onPress={props.onPress}>
        {props.righticon && props.righticon}
        </Pressable>
    </View>
  )
}

export default Input