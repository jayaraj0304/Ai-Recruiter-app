// app/provider.js
"use client";
import { UserDetailContext } from "@/context/UserDetailContext";
import { supabase } from "@/services/supabaseClient";
import React, { useEffect, useState, useContext } from "react";

// Create a new context for theme
export const ThemeContext = React.createContext();

function Provider({ children }) {
  const [user, setUser] = useState();
  const [isDark, setIsDark] = useState(false);

  // Load theme from localStorage on initial load
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setIsDark(savedTheme === "dark");
      applyThemeToDocument(savedTheme === "dark");
    }
    CreateNewUser();
  }, []);

  // Apply theme to the entire document
  const applyThemeToDocument = (darkMode) => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  };

  // Create a new user if not present
  const CreateNewUser = () => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      // Check if user exists
      let { data: Users, error } = await supabase
        .from("Users")
        .select("*")
        .eq("email", user?.email);

      // If user does not exist, create a new user
      if (Users?.length == 0) {
        const { data, error } = await supabase.from("Users").insert([
          {
            name: user?.user_metadata?.name,
            email: user?.email,
            picture: user?.user_metadata?.picture,
          },
        ]);
        console.log(data);
        setUser(data);
        return;
      }
      setUser(Users[0]);
    });
  };

  // Toggle Dark Mode and save to localStorage
  const toggleTheme = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    localStorage.setItem("theme", newDarkMode ? "dark" : "light");
    applyThemeToDocument(newDarkMode);
  };

  return (
    <UserDetailContext.Provider value={{ user, setUser }}>
      {/* ThemeContext.Provider to manage dark/light mode */}
      <ThemeContext.Provider value={{ isDark, toggleTheme }}>
        {/* ❌ Remove the div wrapper with className - we're applying to document now */}
        {children}
      </ThemeContext.Provider>
    </UserDetailContext.Provider>
  );
}

export default Provider;

// Custom hook to access user context
export const useUser = () => {
  const context = useContext(UserDetailContext);
  return context;
};

// Custom hook to access theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  return context;
};