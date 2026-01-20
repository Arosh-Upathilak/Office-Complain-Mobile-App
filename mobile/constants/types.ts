import { Dispatch, ReactNode, SetStateAction } from "react";
import {
  TextInputProps,
  TextProps,
  TextStyle,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";

export interface ScreenWrapperProps {
  children: ReactNode;
  hasBgImage?: boolean;
  bgImage?: any;
}

export interface ThemeColors {
  background: string;
  statusBar: string;
  text: string;
}

export interface AppContextProps {
  theme: ThemeColors;
  notificationCount: number;
  setNotificationCount: Dispatch<SetStateAction<number>>;
}

export type TypoProps = {
  children: any | null;
  color?: string;
  size?: number;
  style?: TextStyle;
  fontWeight?: TextStyle["fontWeight"];
  textProps?: TextProps;
};

export interface InputProps extends TextInputProps {
  icon?: ReactNode;
  inputStyle?: TextStyle;
  righticon?:ReactNode;
  onPress?:()=>void;
}

export interface ButtonProps extends TouchableOpacityProps {
  style?: ViewStyle;
  onPress?: () => void;
  children: ReactNode;
  loading?: boolean;
}

export interface BackButtonProps {
  onPress?: () => void;
}

export interface StatusProps {
  item: string;
  active: boolean;
  onPress?: () => void;
}

export type IssueStatus = "URGENT" | "IN_PROGRESS" | "SOLVED" | "PENDING";



export type ComplaintCategoryId =
  | "Sanitation"
  | "Traffic"
  | "Police"
  | "Utility"
  | "Corruption"
  | "Noise"
  | "Water"
  | "Electricity"
  | "Road"
  | "Environment"
  | "Health"
  | "Animal"
  | "Fire"
  | "Construction"
  | "Other";


export interface CategoryIcon{
  heading:string,
  lib:any,
  name:string
}

export interface Issue {
  id: string;
  title: string;
  referenceId: string;
  status: IssueStatus;
  date: string;
  department:string,
  category: ComplaintCategoryId;
}


export interface IssueProps{
  item : Issue
}

export interface CategoryProps {
  id?:string
  category:CategoryIcon;
  active:boolean;
  onPress:()=>void
}