import React, { useEffect, useState } from "react";
import { View, Image, ScrollView, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Circle } from "react-native-svg";
import {
  byMantra,
  deities,
  meditations,
  pictures,
  week,
  aartis,
} from "../data/catalog";
import { useStore } from "../services/state";
import { useNav } from "../services/routes";
import {
  Button,
  C,
  Txt,
  Tap,
  Heading,
  Entry,
  fill,
  panel,
  row,
} from "../components/UI";
import { Corners, Icon, Mandala } from "../components/Art";
export function useToday() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
const practiceCards = [
  {
    tab: "jap",
    icon: "jap",
    hi: "मंत्र जप",
    en: "Mantra Jap",
    sub: "मंत्र और जप माला",
    subEn: "Mantras & jap counter",
  },
  {
    tab: "aarti",
    icon: "aarti",
    hi: "आरती संग्रह",
    en: "Aarti Sangrah",
    sub: "आरती पाठ और वंदना",
    subEn: "Aartis & invocations",
  },
  {
    tab: "dhyan",
    icon: "lotus",
    hi: "ध्यान साधना",
    en: "Dhyan",
    sub: "ध्यान और श्वास अभ्यास",
    subEn: "Meditation & breathing",
  },
] as const;
export function Calendar({
  onSelect,
  selected,
}: {
  onSelect: (n: number) => void;
  selected: number;
}) {
  const { lang, t } = useStore();
  const now = useToday();
  return (
    <View style={[row, { flexWrap: "wrap", gap: 8 }]}>
      {[1, 2, 3, 4, 5, 6, 0].map((i) => (
        <Tap
          key={i}
          onPress={() => onSelect(i)}
          selected={i === selected}
          style={[
            panel,
            {
              flexGrow: 1,
              alignItems: "center",
              padding: 10,
              backgroundColor: i === selected ? "#f9ebcc" : C.paper,
            },
          ]}
        >
          <Corners ornate />
          <Image
            source={deities[week[i].id].image}
            style={{ height: 40, width: 40, borderRadius: 20 }}
          />
          <Txt size={13} bold>
            {week[i].name[lang]}
          </Txt>
          <Txt size={11} color={C.muted}>
            {i === now.getDay()
              ? t("आज", "Today")
              : deities[week[i].id].short[lang]}
          </Txt>
        </Tap>
      ))}
    </View>
  );
}
export function Home() {
  const { lang, t, data } = useStore(),
    { go, select } = useNav(),
    now = useToday();
  const { width } = useWindowDimensions(),
    mobile = width < 720,
    compact = width < 460;
  const today = now.getDay(),
    [offset, setOffset] = useState(0),
    index = (today + offset + 7) % 7,
    day = week[index],
    d = deities[day.id],
    m = byMantra[day.id];
  const isLakshmi = day.id === "lakshmi";
  const med = meditations.find((x) => x.id === day.dhyan)!,
    aarti = aartis.find((x) => x.id === d.id)!;
  const primary = Object.values(deities).slice(0, mobile ? 7 : 9);
  return (
    <View style={{ gap: mobile ? 21 : 22 }}>
      <View
        style={[
          row,
          { justifyContent: "space-between", gap: 8, flexWrap: "wrap" },
        ]}
      >
        <View>
          <View style={[row, { gap: 9 }]}>
            <Txt serif size={mobile ? 27 : 34}>
              {t("नमस्ते", "Namaste")}
              {data.settings.name
                ? ", " + data.settings.name
                : t(", साधक", ", Sadhak")}
            </Txt>
            <Icon name="sun" size={mobile ? 22 : 27} color="#ba7d28" />
          </View>
          <Txt size={mobile ? 13 : 15} color={C.muted}>
            {t(
              "आज की भक्ति में आपका स्वागत है।",
              "Welcome to your daily devotional practice.",
            )}
          </Txt>
        </View>
        <Tap
          onPress={() => go("calendar")}
          style={[
            row,
            {
              gap: 8,
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: C.line,
              backgroundColor: "#f8efdc",
            },
          ]}
        >
          <Icon name="cal" size={16} color={C.orange} />
          <Txt size={12} color="#775128">
            {now.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </Txt>
        </Tap>
      </View>
      <View>
        <View
          style={{
            minHeight: mobile ? 295 : 311,
            borderRadius: 17,
            overflow: "hidden",
            backgroundColor: "#40151b",
            borderWidth: 1,
            borderColor: "#a87d44",
            justifyContent: "center",
          }}
        >
          <View
            style={[
              { position: "absolute", top: 0 },
              isLakshmi
                ? { right: mobile ? "-25%" : 0, height: "100%", aspectRatio: 2 }
                : { right: 0, bottom: 0, width: mobile ? "71%" : "68%" },
            ]}
          >
            <Image
              source={pictures[day.id + "-hero"]}
              resizeMode="cover"
              style={{ width: "100%", height: "100%" }}
            />
            {isLakshmi && !mobile && (
              <LinearGradient
                colors={["#40151b", "#40151b00"]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={{ ...fill, right: "78%" }}
              />
            )}
          </View>
          <LinearGradient
            colors={[
              "#41171c",
              "#47191efa",
              "#46171cdb",
              "#45171c44",
              "#3e151b00",
            ]}
            locations={
              mobile ? [0, 0.3, 0.46, 0.63, 0.78] : [0, 0.28, 0.42, 0.57, 0.72]
            }
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={fill}
          />
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              left: -90,
              top: -100,
              opacity: 0.12,
            }}
          >
            <Mandala size={285} />
          </View>
          <Corners />
          <View
            style={{
              paddingHorizontal: mobile ? 22 : 36,
              paddingVertical: 25,
              width: mobile ? "84%" : "64%",
              alignItems: "flex-start",
              gap: 4,
            }}
          >
            <View style={[row, { gap: 7, marginBottom: 3 }]}>
              <Icon name="sun" size={16} color="#efd08e" />
              <Txt bold size={13} color="#edcc8a">
                {offset === 0
                  ? t("आज के आराध्य", "Deity of the day")
                  : day.name[lang]}
              </Txt>
              <View
                style={{ height: 1, width: 30, backgroundColor: "#bb924b" }}
              />
            </View>
            <Txt
              serif
              size={mobile ? 33 : 47}
              color="#fff2cf"
              style={{ lineHeight: mobile ? 55 : 72 }}
            >
              {d.name[lang]}
            </Txt>
            <Txt serif size={mobile ? 18 : 23} color="#f4cf8e">
              {m.text}
            </Txt>
            <Txt
              size={mobile ? 12 : 14}
              color="#e3cbb6"
              style={{ maxWidth: mobile ? "82%" : "100%" }}
            >
              {m.meaning[lang]}
            </Txt>
            <View
              style={[
                row,
                { gap: mobile ? 10 : 18, marginTop: 14, flexWrap: "wrap" },
              ]}
            >
              <Button
                onPress={() => go("counter", m.id)}
                text={t("जप आरंभ करें", "Start Jap")}
                icon="jap"
              />
              <Txt size={12} color="#f6ddb2">
                {t("१०८ जप", "108 chants")}
              </Txt>
            </View>
          </View>
        </View>
        <View style={[row, { justifyContent: "center", marginTop: 9, gap: 2 }]}>
          {week.map((w, i) => (
            <Tap
              key={w.id}
              label={w.name[lang]}
              selected={index === i}
              onPress={() => setOffset((i - today + 7) % 7)}
              style={{
                width: 23,
                height: 16,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  width: i === index ? 20 : 6,
                  height: 5,
                  borderRadius: 4,
                  backgroundColor: i === index ? "#955529" : "#d6c3a5",
                }}
              />
            </Tap>
          ))}
        </View>
      </View>
      <View>
        <Heading title={t("साधना के पथ", "Paths of devotion")} />
        <View style={{ flexDirection: mobile ? "column" : "row", gap: 12 }}>
          {practiceCards.map((p) => (
            <Tap
              key={p.tab}
              onPress={() => select(p.tab)}
              style={[
                panel,
                row,
                {
                  flex: mobile ? undefined : 1,
                  minHeight: 91,
                  padding: 11,
                  gap: 13,
                  borderColor: C.gold,
                },
              ]}
            >
              <Image
                source={pictures[p.tab]}
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 10,
                }}
              />
              <View style={{ flex: 1 }}>
                <Txt serif size={mobile ? 21 : 23}>
                  {t(p.hi, p.en)}
                </Txt>
                <Txt size={12} color={C.muted}>
                  {t(p.sub, p.subEn)}
                </Txt>
              </View>
              <View style={{ padding: 4 }}>
                <Icon name="next" size={15} color="#ae854a" />
              </View>
              <Corners ornate />
            </Tap>
          ))}
        </View>
      </View>
      <View>
        <Heading
          title={t("देव दर्शन", "Deity darshan")}
          action={t("सभी देखें", "View all")}
          onAction={() => go("deities")}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "space-between",
            gap: compact ? 15 : 20,
            paddingHorizontal: 3,
          }}
        >
          {primary.map((x) => (
            <Tap
              key={x.id}
              onPress={() => go("deity", x.id)}
              style={{ alignItems: "center", gap: 6 }}
            >
              <View
                style={{
                  padding: 3,
                  borderRadius: 55,
                  borderWidth: 1.4,
                  borderColor: "#cc9c4b",
                }}
              >
                <Image
                  source={x.image}
                  style={{
                    width: mobile ? 57 : 72,
                    height: mobile ? 57 : 72,
                    borderRadius: 40,
                  }}
                />
              </View>
              <View pointerEvents="none" style={{ position: "absolute", top: 0, width: mobile ? 66 : 81, height: mobile ? 66 : 81 }}>
                <Svg width="100%" height="100%" viewBox="0 0 64 64">
                  <Circle cx={32} cy={32} r={30.5} fill="none" stroke="#b68033" strokeWidth={1.2} strokeDasharray="1 3" />
                </Svg>
              </View>
              <Txt size={14} bold>
                {x.short[lang]}
              </Txt>
            </Tap>
          ))}
        </ScrollView>
      </View>
      <View>
        <Heading
          title={
            offset === 0 ? t("आज की साधना", "Today’s practice") : day.name[lang]
          }
        />
        <View style={{ flexDirection: mobile ? "column" : "row", gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Entry
              lotus
              image={pictures.aarti}
              title={aarti[lang]}
              subtitle={t("दिन की आरती", "Aarti of the day")}
              onPress={() => go("lyrics", d.id)}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Entry
              image={pictures.dhyan}
              title={med.name[lang]}
              subtitle={t(
                "अनुशंसित ध्यान · ५ मिनट",
                "Recommended meditation · 5 min",
              )}
              onPress={() => go("meditation", med.id)}
            />
          </View>
        </View>
      </View>
      <View>
        <Heading title={t("साप्ताहिक भक्ति", "Weekly devotion")} />
        <Calendar selected={index} onSelect={(i) => go("deity", week[i].id)} />
      </View>
      <View style={[panel, row, { padding: 17, gap: 14, borderColor: C.gold }]}>
        <Corners ornate />
        <Icon name="book" color={C.orange} />
        <View style={{ flex: 1 }}>
          <Txt bold>{t("भक्ति परिचय", "Devotional insight")}</Txt>
          <Txt size={14} color={C.muted}>
            {d.intro[lang]}
          </Txt>
        </View>
      </View>
    </View>
  );
}
