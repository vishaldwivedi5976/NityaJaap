import React from "react";
import { Image, StyleSheet, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import type { Mantra } from "../data/catalog";
import { useNav } from "../services/routes";
import { useStore } from "../services/state";
import { Icon } from "./Art";
import { Button, C, Tap, Txt, fill, row } from "./UI";

const parchment = "#faecd8";

export function MantraHero({ mantra }: { mantra: Mantra }) {
  const { width, fontScale } = useWindowDimensions();
  const { lang, t, data, favorite } = useStore();
  const { go, back } = useNav();
  const compact = width < 540;
  const stacked = compact && (mantra.text.length > 60 || fontScale > 1.35);
  const favoriteKey = "mantra/" + mantra.id;
  const saved = data.favorites.includes(favoriteKey);
  return (
    <View style={[styles.card, { padding: compact ? 18 : 32 }]}>
      <View
        accessible={false}
        pointerEvents="none"
        style={[fill, stacked && styles.shortArt]}
      >
        <Image
          source={mantra.image}
          accessible={false}
          resizeMode="cover"
          style={styles.image}
        />
        <LinearGradient
          colors={[
            "#fff2df",
            parchment,
            "#faecd8e8",
            "#faecd89e",
            "#faecd828",
            "#faecd800",
          ]}
          locations={[0, 0.35, 0.42, 0.52, 0.63, 0.7]}
          start={{ x: 0, y: 0.58 }}
          end={{ x: 1, y: 0.42 }}
          style={fill}
        />
        {stacked && (
          <LinearGradient
            colors={["#faecd800", parchment]}
            start={{ x: 0, y: 0.55 }}
            end={{ x: 0, y: 1 }}
            style={fill}
          />
        )}
      </View>
      <View style={[row, { gap: 4, marginBottom: stacked ? 84 : 4 }]}>
        <Tap onPress={back} label={t("वापस", "Back")} style={styles.back}>
          <Icon name="back" size={15} color={C.orange} />
          <Txt color={C.orange} size={14}>
            {t("मंत्र जप", "Mantra Jap")}
          </Txt>
        </Tap>
      </View>
      <View style={{ width: stacked ? "100%" : "65%", gap: 5 }}>
        <Txt serif size={compact ? 26 : 37} color={C.maroon}>
          {mantra.text}
        </Txt>
        <Txt size={compact ? 15 : 18} color={C.orange}>
          {mantra.latin}
        </Txt>
        <Txt size={compact ? 16 : 18}>{mantra.meaning[lang]}</Txt>
        <Txt size={compact ? 14 : 16} style={{ marginTop: 9 }}>
          {mantra.description[lang]}
        </Txt>
      </View>
      <View style={{ marginTop: 16, alignItems: "flex-start", gap: 5 }}>
        <Txt size={12} color={C.muted}>
          {t("अनुशंसित जप", "Recommended chants")} · {mantra.count}
        </Txt>
        <View style={[row, { gap: 5, flexWrap: "wrap" }]}>
          <Button
            text={t("जप आरंभ करें", "Start Jap")}
            icon="jap"
            onPress={() => go("counter", mantra.id)}
          />
          <Tap
            selected={saved}
            label={t("प्रिय सूची बदलें", "Toggle favorite")}
            onPress={() => favorite(favoriteKey)}
            style={styles.favorite}
          >
            <Icon name="heart" size={19} color={C.maroon} fill={saved} />
          </Tap>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: parchment,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#eddbc0",
    overflow: "hidden",
    justifyContent: "center",
    minHeight: 280,
  },
  shortArt: { bottom: undefined, height: 158 },
  image: {
    position: "absolute",
    right: 0,
    top: 0,
    height: "100%",
    width: "71%",
  },
  back: { ...row, gap: 3, minHeight: 44, paddingRight: 8 },
  favorite: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 22,
    backgroundColor: "#faecd8d9",
  },
});
