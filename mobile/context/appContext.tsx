import { DarkTheme, LightTheme } from "@/constants/theme";
import { AppContextProps, ThemeColors } from "@/constants/types";
import { createContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

export const AppContext = createContext<AppContextProps>({
    theme: LightTheme,
    notificationCount: 0,
    setNotificationCount: ()=> {},
});

export const AppContextProvider = ({children}: {children: React.ReactNode}) =>{
    const [theme, setTheme] = useState<ThemeColors >(LightTheme);
    const scheme = useColorScheme();
    const [notificationCount,setNotificationCount] = useState(10);

    useEffect(()=>{
        if(scheme === 'dark') 
        setTheme(DarkTheme)
    },[scheme])
    

    return(
        <AppContext.Provider value={{theme,notificationCount,setNotificationCount}}>
            {children}
        </AppContext.Provider>
    )
}