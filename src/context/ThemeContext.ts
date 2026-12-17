import {
  createContext,
  type Dispatch,
  type SetStateAction,
} from "react";

export interface ThemeContextValue {
  theme: boolean;
  setTheme: Dispatch<SetStateAction<boolean>>;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export default ThemeContext;