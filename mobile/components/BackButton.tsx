import { Pressable } from 'react-native'
import React, { useContext } from 'react'
import Fontisto from '@expo/vector-icons/Fontisto';
import { AppContext } from '@/context/appContext';
import { BackButtonProps } from '@/constants/types';
import { spacingY } from '@/constants/theme';

const BackButton = ({onPress}:BackButtonProps) => {
    const { theme } = useContext(AppContext);
  return (
    <Pressable onPress={onPress} className='w-full' style={{paddingVertical:spacingY._25}}>
      <Fontisto name="angle-left" size={28} color={theme.text} />
    </Pressable>
  )
}

export default BackButton