import { View, TouchableOpacity } from "react-native";
import React, { useContext } from "react";
import Loading from "./Loading";
import { ButtonProps } from "@/constants/types";
import { radius, spacingX} from "@/constants/theme";
import { AppContext } from "@/context/appContext";
import { verticalScale } from "@/utils/styling";

const Button = ({ style, onPress, children, loading = false }: ButtonProps) => {
    const { theme } = useContext(AppContext);
  if (loading) {
    return (
      <View style={[style,{height:verticalScale(56),paddingHorizontal:spacingX._3, backgroundColor:"#258cf4", borderRadius:radius._12,justifyContent:"center",alignItems:"center"}]}>
        <Loading color={theme.text} size={24}/>
      </View>
    );
  }
  return (
  <TouchableOpacity onPress={onPress} style={[style,{height:verticalScale(56),paddingHorizontal:spacingX._3, backgroundColor:"#258cf4", borderRadius:radius._12,justifyContent:"center",alignItems:"center"}]}>
    {children}
  </TouchableOpacity>
)};

export default Button;
