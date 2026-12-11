import { createContext, useContext, useEffect, useState } from "react";

const themeContext = createContext(null);

export const usetheme = () => useContext(themeContext);

export default function ThemeContext({ children }) {
    const [isDark, setIsDark] = useState(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) return savedTheme === "dark";
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    function changeTheme() {
        setIsDark(!isDark);
    }

    useEffect(() => {
        localStorage.setItem("theme", isDark ? "dark" : "light");
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    return (
    <themeContext.Provider value={{ isDark, changeTheme }}>
        {children}
    </themeContext.Provider>
    );
}