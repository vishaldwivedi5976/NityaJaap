import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Language } from "../data/catalog";

export type Counter = { count: number; target: number; paused: boolean };
type UserSettings = {
  language: Language;
  name: string;
  reminder: string;
  notificationId: string | null;
};
export type MeditationSession = {
  id: string;
  practice: string;
  date: string;
  minutes: number;
};
export type Store = {
  settings: UserSettings;
  favorites: string[];
  counters: Record<string, Counter>;
  history: Record<string, Record<string, number>>;
  sessions: MeditationSession[];
};
const initial: Store = {
  settings: {
    language: "hi",
    name: "",
    reminder: "07:00",
    notificationId: null,
  },
  favorites: [],
  counters: {},
  history: {},
  sessions: [],
};
const KEY = "japsadhna.practice.v1";
export const dateKey = (d = new Date()) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export const blankCounter = (): Counter => ({
  count: 0,
  target: 108,
  paused: false,
});
type Context = {
  data: Store;
  update: (fn: (s: Store) => Store) => void;
  ready: boolean;
  error: string;
  retry: () => void;
  lang: Language;
  t: (h: string, e: string) => string;
  favorite: (key: string) => void;
};
const C = createContext<Context>(null!);
export const useStore = () => useContext(C);
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState(initial),
    [ready, setReady] = useState(false),
    [error, setError] = useState(""),
    [attempt, retry] = useState(0);
  const queue = useRef(Promise.resolve()),
    revision = useRef(0);
  useEffect(() => {
    let live = true;
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        const saved = raw ? JSON.parse(raw) : initial;
        if (live) {
          setData({
            ...initial,
            ...saved,
            settings: { ...initial.settings, ...saved.settings },
          });
          setReady(true);
          setError("");
        }
      })
      .catch(() => {
        if (live) setError("load");
      });
    return () => {
      live = false;
    };
  }, [attempt]);
  useEffect(() => {
    if (!ready) return;
    const seq = ++revision.current;
    queue.current = queue.current
      .then(async () => {
        if (seq !== revision.current) return;
        await AsyncStorage.setItem(KEY, JSON.stringify(data));
        if (seq === revision.current) setError("");
      })
      .catch(() => setError("save"));
  }, [data, ready]);
  const lang = data.settings.language;
  return (
    <C.Provider
      value={{
        data,
        update: setData,
        ready,
        error,
        lang,
        t: (h, e) => (lang === "hi" ? h : e),
        retry: () => (ready ? setData((s) => ({ ...s })) : retry((n) => n + 1)),
        favorite: (key) =>
          setData((s) => ({
            ...s,
            favorites: s.favorites.includes(key)
              ? s.favorites.filter((k) => k !== key)
              : [...s.favorites, key],
          })),
      }}
    >
      {children}
    </C.Provider>
  );
}
