import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Image,
  Platform,
  ScrollView,
  StatusBar,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import { Home } from "./src/screens/Home";
import { Library, Detail, DevotionalReader } from "./src/screens/Library";
import { CounterScreen, Meditation } from "./src/screens/Practice";
import { History, Settings, WeekScreen } from "./src/screens/Personal";
import { dateKey, StoreProvider, useStore } from "./src/services/state";
import { NavContext, Page, Route, Tab } from "./src/services/routes";
import { Icon, Mandala } from "./src/components/Art";
import { Button, C, Fade, Round, Tap, Txt, row } from "./src/components/UI";
function BrandMark({ size }: { size: number }) {
  return (
    <Image
      accessible={false}
      source={require("./assets/brand-mark.png")}
      style={{ width: size, height: size, borderRadius: size / 2 }}
    />
  );
}
const tabs = [
  { id: "home", hi: "मुखपृष्ठ", en: "Home", icon: "home" },
  { id: "jap", hi: "मंत्र जप", en: "Mantra Jap", icon: "jap" },
  { id: "aarti", hi: "आरती संग्रह", en: "Aarti Sangrah", icon: "aarti" },
  { id: "dhyan", hi: "ध्यान", en: "Dhyan", icon: "lotus" },
] as const;
const bottomTabs = [
  ...tabs,
  { id: "settings", hi: "प्रोफ़ाइल", en: "Profile", icon: "user" },
] as const;
type BottomTab = (typeof bottomTabs)[number]["id"];
const first: Route[] = [{ page: "home" }];
function Tabs({
  active,
  select,
  bottom,
}: (
  | { active: Tab; select: (t: Tab) => void; bottom?: false }
  | { active: BottomTab; select: (t: BottomTab) => void; bottom: true }
)) {
  const { lang } = useStore();
  return (
    <View
      style={[row, { gap: bottom ? 0 : 7, justifyContent: "space-around" }]}
    >
      {(bottom ? bottomTabs : tabs).map((tab) => {
        const on = active === tab.id,
          color = bottom
            ? on
              ? "#ffe4a4"
              : "#edbd66"
            : on
              ? "#ffdb97"
              : "#ebd5c3";
        return (
          <Tap
            key={tab.id}
            selected={on}
            label={tab[lang]}
            onPress={() => {
              if (bottom) select(tab.id);
              else if (tab.id !== "settings") select(tab.id);
            }}
            style={{
              flex: bottom ? 1 : undefined,
              alignItems: "center",
              justifyContent: "center",
              minHeight: bottom ? 58 : 40,
              flexDirection: bottom ? "column" : "row",
              gap: bottom ? 2 : 8,
              paddingHorizontal: bottom ? 2 : 13,
              borderRadius: bottom ? 0 : 20,
              backgroundColor: on && !bottom ? "#663237" : "transparent",
            }}
          >
            <Icon
              name={bottom && on && tab.id === "home" ? "home-solid" : tab.icon}
              color={color}
              fill={bottom && on && tab.id === "home"}
              size={bottom ? 21 : 17}
            />
            <Txt size={bottom ? 10 : 14} color={color} bold={on} lines={bottom ? 1 : undefined}>
              {tab[lang]}
            </Txt>
          </Tap>
        );
      })}
    </View>
  );
}
function Shell() {
  const { ready, error, retry, lang, t, data } = useStore(),
    { width } = useWindowDimensions(),
    wide = width >= 870;
  const [stack, setStack] = useState<Route[]>(first),
    route = stack[stack.length - 1],
    scroller = useRef<ScrollView>(null);
  const active = ([...stack]
    .reverse()
    .find((r) => tabs.some((tab) => r.page === tab.id))?.page ?? "home") as Tab;
  const change = (next: Route[]) => {
    setStack(next);
    if (Platform.OS === "web")
      window.history.pushState(
        { japsadhna: next },
        "",
        "#" +
          next.at(-1)!.page +
          (next.at(-1)!.id ? "/" + next.at(-1)!.id : ""),
      );
  };
  const go = (page: Page, id?: string) => change([...stack, { page, id }]);
  const select = (tab: Tab) => {
    if (route.page !== tab)
      change(tab === "home" ? first : [...first, { page: tab }]);
    else scroller.current?.scrollTo({ y: 0, animated: true });
  };
  const back = useCallback(() => {
    if (stack.length <= 1) return false;
    if (Platform.OS === "web" && window.history.state?.japsadhna)
      window.history.back();
    else setStack((s) => s.slice(0, -1));
    return true;
  }, [stack]);
  useEffect(() => {
    if (Platform.OS !== "web") {
      const sub = BackHandler.addEventListener("hardwareBackPress", back);
      return () => sub.remove();
    }
  }, [back]);
  useEffect(() => {
    if (Platform.OS !== "web") return;
    const current = window.history.state?.japsadhna;
    if (Array.isArray(current) && current.length) setStack(current);
    else window.history.replaceState({ japsadhna: first }, "", "#home");
    const pop = (e: PopStateEvent) => setStack(e.state?.japsadhna ?? first);
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  useEffect(() => {
    scroller.current?.scrollTo({ y: 0, animated: false });
  }, [route]);
  useEffect(() => {
    if (Platform.OS !== "web" || !data.settings.notificationId) return;
    const tick = () => {
      const now = new Date(),
        key = dateKey(now);
      if (
        now.toTimeString().slice(0, 5) !== data.settings.reminder ||
        !("Notification" in window) ||
        Notification.permission !== "granted"
      )
        return;
      try {
        if (localStorage.getItem("japsadhna.reminded") !== key) {
          new Notification("JapSadhna", {
            body: t(
              "आपकी दैनिक साधना का समय हो गया है।",
              "It is time for your daily practice.",
            ),
          });
          localStorage.setItem("japsadhna.reminded", key);
        }
      } catch {}
    };
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, [data.settings.notificationId, data.settings.reminder, lang]);
  useEffect(() => {
    if (Platform.OS === "web") document.documentElement.lang = lang;
  }, [lang]);
  const [fonts, fontError] = useFonts({
    DevSerif: require("@expo-google-fonts/noto-serif-devanagari/600SemiBold/NotoSerifDevanagari_600SemiBold.ttf"),
    DevSans: require("@expo-google-fonts/noto-sans-devanagari/400Regular/NotoSansDevanagari_400Regular.ttf"),
    DevMedium: require("@expo-google-fonts/noto-sans-devanagari/600SemiBold/NotoSansDevanagari_600SemiBold.ttf"),
  });
  const render = () => {
    switch (route.page) {
      case "home":
        return <Home />;
      case "jap":
      case "aarti":
      case "dhyan":
      case "deities":
      case "favorites":
        return <Library page={route.page} />;
      case "mantra":
      case "deity":
      case "chalisa":
      case "lyrics":
        return <Detail page={route.page} id={route.id!} />;
      case "counter":
        return <CounterScreen id={route.id!} />;
      case "readings":
        return <DevotionalReader id={route.id!} />;
      case "meditation":
        return <Meditation id={route.id!} />;
      case "settings":
        return <Settings />;
      case "history":
        return <History />;
      case "calendar":
        return <WeekScreen />;
    }
  };
  if (!ready || (!fonts && !fontError))
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: C.bg,
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <BrandMark size={64} />
        {error ? (
          <>
            <Txt>
              {t(
                "साधना डेटा खुल नहीं सका।",
                "Your practice data could not be loaded.",
              )}
            </Txt>
            <Button text={t("पुनः प्रयास", "Retry")} onPress={retry} />
          </>
        ) : (
          <ActivityIndicator color={C.maroon} />
        )}
      </View>
    );
  return (
    <NavContext.Provider value={{ go, select, tab: active, back }}>
      <View style={{ flex: 1, backgroundColor: C.bg, overflow: "hidden" }}>
        <StatusBar barStyle="light-content" backgroundColor={C.maroon} />
        <SafeAreaView
          edges={["top", "left", "right"]}
          style={{ backgroundColor: C.maroon }}
        >
          <View
            style={{
              overflow: "hidden",
              borderBottomWidth: 2,
              borderColor: "#bc9456",
            }}
          >
            <View
              pointerEvents="none"
              style={{
                position: "absolute",
                right: -74,
                top: -85,
                opacity: 0.17,
              }}
            >
              <Mandala size={230} />
            </View>
            <View
              style={[
                row,
                {
                  width: "100%",
                  maxWidth: 1276,
                  alignSelf: "center",
                  justifyContent: "space-between",
                  paddingHorizontal: wide ? 42 : 16,
                  minHeight: wide ? 78 : 65,
                  gap: 8,
                },
              ]}
            >
              <Tap
                label="JapSadhna Home"
                onPress={() => select("home")}
                style={[row, { gap: 9 }]}
              >
                <BrandMark size={wide ? 49 : 39} />
                <View>
                  <Txt
                    serif
                    size={wide ? 27 : 23}
                    color="#ffe5ac"
                    style={{ lineHeight: wide ? 34 : 29 }}
                  >
                    JapSadhna
                  </Txt>
                  <Txt
                    size={wide ? 9 : 8}
                    color="#dec4a2"
                    style={{ letterSpacing: 1.5, lineHeight: 14 }}
                  >
                    A JOURNEY OF DEVOTION
                  </Txt>
                </View>
              </Tap>
              {wide && <Tabs active={active} select={select} />}
              <View style={[row, { gap: 8 }]}>
                <Round
                  dark
                  icon="heart"
                  label={t("मेरे प्रिय", "Favorites")}
                  onPress={() => go("favorites")}
                />
                <Round
                  dark
                  icon="bell"
                  label={t("स्मरण और सेटिंग्स", "Reminders and settings")}
                  onPress={() => go("settings")}
                />
              </View>
            </View>
          </View>
        </SafeAreaView>
        <SafeAreaView
          edges={wide ? ["bottom", "left", "right"] : ["left", "right"]}
          style={{ flex: 1 }}
        >
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              right: -120,
              top: -110,
              opacity: 0.1,
            }}
          >
            <Mandala size={370} />
          </View>
          <ScrollView
            ref={scroller}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: wide ? 42 : 16,
              paddingTop: wide ? 26 : 18,
              paddingBottom: 32,
              width: "100%",
              maxWidth: 1276,
              alignSelf: "center",
            }}
          >
            {error === "save" && (
              <Button
                text={t("प्रगति सहेजने का पुनः प्रयास", "Retry saving progress")}
                quiet
                onPress={retry}
              />
            )}
            <Fade key={route.page + "/" + route.id}>{render()}</Fade>
          </ScrollView>
        </SafeAreaView>
        {!wide && (
          <SafeAreaView
            edges={["bottom", "left", "right"]}
            style={{
              paddingHorizontal: 8,
              paddingTop: 4,
              paddingBottom: 4,
            }}
          >
            <LinearGradient
              colors={["#742317", "#4f100d", "#350909"]}
              style={{ borderRadius: 22, borderWidth: 1, borderColor: C.gold, paddingHorizontal: 4 }}
            >
              <Tabs
                bottom
                active={route.page === "settings" ? "settings" : active}
                select={(tab) => {
                  if (tab !== "settings") select(tab);
                  else if (route.page !== "settings") change([...first, { page: "settings" }]);
                  else scroller.current?.scrollTo({ y: 0, animated: true });
                }}
              />
            </LinearGradient>
          </SafeAreaView>
        )}
      </View>
    </NavContext.Provider>
  );
}
export default function App() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
