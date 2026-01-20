import { Text } from 'react-native'
import React from 'react'
import { TypoProps } from '@/constants/types'
import { verticalScale } from '@/utils/styling';


const Typo = ({children,color,size=16,style,fontWeight="400",textProps ={}}: TypoProps) => {

  return (

    <Text style={[{fontSize:verticalScale(size),color,fontWeight:fontWeight},style]} {...textProps}>
      {children}
    </Text>
  )
}

export default Typo