import { createContext, useContext, useState, type SetStateAction } from "react";

interface themeInterface {
    theme: boolean,
    setTheme: React.Dispatch<SetStateAction<boolean>>
}

export const ThemeContext = createContext<themeInterface | null>(null)

export const ThemeProvider = ({children}: {children: React.ReactNode}) => {
    const [theme, setTheme] = useState<boolean>(false)

    return (
        <ThemeContext.Provider value={{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const theme = useContext(ThemeContext)
    if (!theme) throw new Error("useTheme must be used within ThemeProvider")
    return theme
}



