import "./theme.css";
import { type PropsWithChildren } from "react";

export type ThemeProviderProps = PropsWithChildren;

export const ThemeProvider = ({ children }: ThemeProviderProps) => children;
