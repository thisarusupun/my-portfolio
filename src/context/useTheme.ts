import { useContext } from "react";
import ThemeContext, { type ThemeContextValue } from "./ThemeContext";

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (value === undefined) {
    throw new Error("useTheme must be used within ThemeContextProvider");
  }
  return value;
}