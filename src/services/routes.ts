import { createContext, useContext } from "react";
export type Tab = "home" | "jap" | "aarti" | "dhyan";
export type Page =
  | Tab
  | "mantra"
  | "counter"
  | "lyrics"
  | "chalisa"
  | "readings"
  | "meditation"
  | "settings"
  | "favorites"
  | "history"
  | "deities"
  | "deity"
  | "calendar";
export type Route = { page: Page; id?: string };
export const NavContext = createContext<{
  go: (page: Page, id?: string) => void;
  back: () => void;
  tab: Tab;
  select: (tab: Tab) => void;
}>(null!);
export const useNav = () => useContext(NavContext);
