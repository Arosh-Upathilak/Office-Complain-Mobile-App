import React, { ReactNode } from 'react';
import {
  View,
  StatusBar,
  useColorScheme,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as SystemUI from 'expo-system-ui';
import { LightTheme, DarkTheme, spacingX, spacingY } from '@/constants/theme';
import { ScreenWrapperProps } from '@/constants/types';


const ScreenWrapper = ({children,hasBgImage = false,bgImage}: ScreenWrapperProps) => {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? DarkTheme : LightTheme;

  SystemUI.setBackgroundColorAsync(theme.background);

  const Content = (
    <>
      <StatusBar
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.statusBar}
      />
      <View style={{ flex: 1, backgroundColor: theme.background,paddingHorizontal:spacingX._3,paddingVertical:spacingY._10}}>
        {children}
      </View>
    </>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background,paddingHorizontal:spacingX._3}}>
      {hasBgImage && bgImage ? (
        <ImageBackground 
          source={bgImage}
          resizeMode="cover"
          style={{ flex: 1 }}
        >
          {Content}
        </ImageBackground>
      ) : (
        Content
      )}
    </SafeAreaView>
  );
};

export default ScreenWrapper;
