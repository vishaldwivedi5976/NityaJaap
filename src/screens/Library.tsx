import React, { useState } from "react";
import {
  View,
  Image,
  TextInput,
  useWindowDimensions,
  Share,
  Platform,
  Linking,
} from "react-native";
import chalisas from "../data/chalisas.json";
import { devotionalReadings } from "../data/devotionalReadings";
import { MantraHero } from "../components/MantraHero";
import { LibraryBanner } from "../components/LibraryBanner";
import {
  aartis,
  byMantra,
  mantras,
  deities,
  meditations,
  pictures,
  words,
} from "../data/catalog";
import { useStore } from "../services/state";
import { useNav, Page } from "../services/routes";
import {
  Back,
  Button,
  C,
  Choice,
  Entry,
  Heading,
  Round,
  Tap,
  Txt,
  panel,
  row,
} from "../components/UI";
import { Corners, Icon } from "../components/Art";
import { audioTracks } from "../data/audio";
import { AudioTrack } from "../components/AudioTrack";
type Item = {
  id: string;
  hi: string;
  en: string;
  sub: string;
  search: string;
  image: number;
  page: Page;
  key: string;
};

export function Library({
  page,
}: {
  page: "jap" | "aarti" | "dhyan" | "deities" | "favorites";
}) {
  const { lang, t, data } = useStore(),
    { go, back } = useNav(),
    { width } = useWindowDimensions();
  const [query, setQuery] = useState(""),
    [onlyFav, setFav] = useState(false);
  const ms: Item[] = mantras.map((m) => ({
    id: m.id,
    ...m.category,
    sub: m.text,
    image: m.image,
    page: "mantra",
    key: "mantra/" + m.id,
    search: m.text + " " + m.latin,
  }));
  const as: Item[] = aartis.map((a) => ({
    ...a,
    sub: deities[a.id].name[lang],
    image: deities[a.id].image,
    page: "lyrics",
    key: "lyrics/" + a.id,
    search: deities[a.id].name.hi + " " + deities[a.id].name.en,
  }));
  const ds: Item[] = meditations.map((d) => ({
    id: d.id,
    ...d.name,
    sub: d.guide[lang],
    image: d.image,
    page: "meditation",
    key: "meditation/" + d.id,
    search: d.id,
  }));
  const chalisaItems: Item[] = chalisas.map((c) => ({
    id: c.id,
    hi: c.hi,
    en: c.en,
    image: pictures[c.id],
    sub: t("चालीसा पाठ", "Chalisa reading"),
    page: "chalisa",
    key: "chalisa/" + c.id,
    search: c.id,
  }));
  const items =
    page === "jap"
      ? ms
      : page === "aarti"
        ? as
        : page === "dhyan"
          ? ds
          : page === "favorites"
            ? [...ms, ...as, ...ds, ...chalisaItems].filter((x) =>
                data.favorites.includes(x.key),
              )
            : Object.values(deities).map((d) => ({
                id: d.id,
                ...d.name,
                sub: d.intro[lang],
                image: d.image,
                page: "deity" as Page,
                key: d.id,
                search: d.id,
              }));
  const filtered = items.filter(
    (x) =>
      (!onlyFav || data.favorites.includes(x.key)) &&
      [x.hi, x.en, x.search, x.id]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const title = {
    jap: t("मंत्र जप", "Mantra Jap"),
    aarti: t("आरती संग्रह", "Aarti Sangrah"),
    dhyan: t("ध्यान साधना", "Dhyan"),
    deities: t("देव दर्शन", "Deity darshan"),
    favorites: t("मेरे प्रिय", "Favorites"),
  }[page];
  const intro = {
    jap: t(
      "अपना मंत्र चुनें और जप माला आरंभ करें।",
      "Choose a mantra and begin your mala.",
    ),
    aarti: t(
      "देवी-देवताओं की पारंपरिक आरतियाँ।",
      "Traditional aartis for devotional reading.",
    ),
    dhyan: t(
      "एक शांत आसन चुनें और श्वास पर लौटें।",
      "Take a comfortable seat and return to your breath.",
    ),
    deities: "",
    favorites: "",
  }[page];
  return (
    <View style={{ gap: 16 }}>
      {["deities", "favorites"].includes(page) && <Back onPress={back} />}
      {page === "jap" || page === "dhyan" || page === "aarti" ? (
        <LibraryBanner page={page} title={title} intro={intro} />
      ) : (
        <Heading title={title} />
      )}
      <View style={[row, panel, { paddingHorizontal: 14, gap: 10 }]}>
        <Corners ornate />
        <Icon name="search" size={19} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          accessibilityLabel={t("खोजें", "Search")}
          placeholder={t("नाम या मंत्र खोजें…", "Search by name or mantra…")}
          placeholderTextColor={C.muted}
          style={{
            flex: 1,
            color: C.ink,
            fontFamily: "DevSans",
            fontSize: 15,
            minHeight: 48,
          }}
        />
      </View>
      {["jap", "aarti", "dhyan"].includes(page) && (
        <View style={[row, { gap: 8 }]}>
          <Choice
            text={t("सभी", "All") + " · " + items.length}
            active={!onlyFav}
            onPress={() => setFav(false)}
          />
          <Choice
            text={t("प्रिय", "Favorites")}
            active={onlyFav}
            onPress={() => setFav(true)}
          />
        </View>
      )}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        {filtered.map((x) => (
          <View
            key={x.key}
            style={{
              width: width >= 1000 ? "32.4%" : width >= 640 ? "48.7%" : "100%",
            }}
          >
            <Entry
              title={x[lang]}
              subtitle={x.sub}
              image={x.image}
              onPress={() => go(x.page, x.id)}
            />
          </View>
        ))}
      </View>
      {!filtered.length && (
        <View style={[panel, { padding: 24 }]}>
          <Corners ornate />
          <Txt>
            {query
              ? t("कोई परिणाम नहीं मिला।", "No matching results.")
              : t(
                  "प्रिय सूची खाली है। किसी पाठ या ध्यान पर हृदय चिह्न चुनें।",
                  "Your favorites are empty. Select the heart on a reading or meditation to save it.",
                )}
          </Txt>
        </View>
      )}
    </View>
  );
}
const readingsTitle = words(
  "मंत्र, श्लोक और स्तोत्र",
  "Mantras, shlokas and stotras",
);
const readingKinds = {
  mantra: words("मंत्र", "Mantra"),
  shloka: words("श्लोक", "Shloka"),
  stotra: words("स्तोत्र से चयनित अंश", "Stotra excerpt"),
};

export function DevotionalReader({ id }: { id: string }) {
  const { lang } = useStore();
  const { back } = useNav();
  const collection = devotionalReadings[id];
  const name = deities[id]?.name ?? byMantra[id]?.category;
  return (
    <View
      style={{ gap: 15, width: "100%", maxWidth: 850, alignSelf: "center" }}
    >
      <Back onPress={back} />
      {collection && (
        <>
          <View>
            <Txt size={15} color={C.orange}>
              {name[lang]}
            </Txt>
            <Txt serif size={26}>
              {readingsTitle[lang]}
            </Txt>
          </View>
          {(["mantra", "shloka", "stotra"] as const).map((kind) => (
            <View key={kind} style={[panel, { padding: 18, gap: 6 }]}>
              <Corners ornate />
              <Txt color={C.orange} size={13}>
                {readingKinds[kind][lang]}
              </Txt>
              <Txt bold size={18}>
                {collection[kind].title[lang]}
              </Txt>
              <Txt serif size={19} style={{ lineHeight: 33, marginTop: 4 }}>
                {collection[kind].text}
              </Txt>
            </View>
          ))}
        </>
      )}
    </View>
  );
}

export function Detail({
  id,
  page,
}: {
  id: string;
  page: "deity" | "lyrics" | "mantra" | "chalisa";
}) {
  const { data, t, lang, favorite } = useStore(),
    { back, go } = useNav(),
    { width } = useWindowDimensions();
  const m = byMantra[id],
    d = deities[id],
    a = aartis.find((x) => x.id === id),
    collection = devotionalReadings[id],
    chalisa = chalisas.find((x) => x.id === id),
    reading = page === "chalisa" ? chalisa : page === "lyrics" ? a : undefined;
  const title = reading
      ? reading[lang]
      : page === "mantra"
        ? m.category[lang]
        : d.name[lang],
    favKey = page + "/" + id;
  const [message, setMessage] = useState("");
  const share = async () => {
    if (!reading) return;
    const paragraphs =
      "sections" in reading
        ? reading.sections.flatMap((section) => [
            section.title.hi,
            ...section.verses,
          ])
        : reading.lyrics;
    const text = [reading.hi, ...paragraphs, reading.source].join("\n\n");
    try {
      if (Platform.OS === "web" && !navigator.share) {
        await navigator.clipboard.writeText(text);
        setMessage(
          page === "chalisa"
            ? t("चालीसा कॉपी की गई।", "Chalisa copied.")
            : t("आरती कॉपी की गई।", "Aarti copied."),
        );
      } else await Share.share({ message: text, title: reading.hi });
    } catch {
      setMessage(t("साझा नहीं हो सका।", "Sharing was unavailable."));
    }
  };
  const showHero = !!m && (page === "mantra" || page === "deity");
  return (
    <View
      style={{ gap: 15, maxWidth: 850, width: "100%", alignSelf: "center" }}
    >
      {showHero ? (
        <MantraHero mantra={m} />
      ) : (
        <>
          <Back onPress={back} compact={page === "lyrics"} />
          <View style={[panel, row, { padding: 14, gap: 15 }]}>
            <Corners ornate />
            <Image
              source={d?.image ?? m.image}
              style={{
                width: width < 500 ? 70 : 100,
                height: width < 500 ? 70 : 100,
                borderRadius: 13,
              }}
            />
            <View style={{ flex: 1 }}>
              <Txt size={13} color={C.orange}>
                {page === "chalisa"
                  ? t("चालीसा", "Chalisa")
                  : page === "lyrics"
                    ? t("आरती संग्रह", "Aarti Sangrah")
                    : page === "deity"
                      ? t("देव दर्शन", "Deity darshan")
                      : t("मंत्र जप", "Mantra Jap")}
              </Txt>
              <Txt serif size={width < 500 ? 22 : 30}>
                {title}
              </Txt>
            </View>
            {page !== "deity" && (
              <Round
                icon="heart"
                active={data.favorites.includes(favKey)}
                label={t("प्रिय सूची बदलें", "Toggle favorite")}
                onPress={() => favorite(favKey)}
              />
            )}
          </View>
        </>
      )}
      {reading ? (
        <>
          <View style={[row, { justifyContent: "space-between" }]}>
            <Txt serif size={22}>
              {page === "chalisa"
                ? t("चालीसा पाठ", "Chalisa reading")
                : t("आरती पाठ", "Aarti lyrics")}
            </Txt>
            <Button
              quiet={page === "chalisa"}
              light={page === "lyrics"}
              icon="share"
              text={t("साझा करें", "Share")}
              onPress={share}
            />
          </View>
          {message && <Txt>{message}</Txt>}
          {page === "lyrics" && a?.audioTrack === "ganesha" && (
            <AudioTrack track={audioTracks.ganesha} />
          )}
          <View
            style={[
              panel,
              { padding: width < 500 ? 18 : 32, gap: 19, alignItems: "center" },
              page === "lyrics" && { marginTop: 12, paddingTop: 25 },
            ]}
          >
            <Corners ornate lotus={page === "lyrics"} />
            {page === "chalisa" && <Icon name="book" color={C.orange} />}
            {("sections" in reading
              ? reading.sections
              : [{ title: null, verses: reading.lyrics }]
            ).map((section, i) => (
              <View key={i} style={{ gap: 18, alignItems: "center" }}>
                {section.title && (
                  <Txt bold size={16} color={C.orange}>
                    {section.title[lang]}
                  </Txt>
                )}
                {section.verses.map((verse, j) => (
                  <Txt
                    key={j}
                    serif
                    size={width < 500 ? 18 : 21}
                    style={{
                      textAlign: "center",
                      lineHeight: width < 500 ? 34 : 39,
                    }}
                  >
                    {verse}
                  </Txt>
                ))}
              </View>
            ))}
          </View>
          <Tap onPress={() => void Linking.openURL(reading.source)}>
            <Txt size={13} color={C.orange}>
              {t("पाठ का स्रोत", "Text source")} · {reading.publisher} ↗
            </Txt>
          </Tap>
        </>
      ) : (
        <>
          {!m && <Txt>{d.intro[lang]}</Txt>}
          {a && (
            <Entry
              title={a[lang]}
              subtitle={t("संबंधित आरती", "Related aarti")}
              image={pictures.aarti}
              onPress={() => go("lyrics", id)}
            />
          )}
          {chalisa && (
            <Entry
              title={chalisa[lang]}
              subtitle={t("संबंधित चालीसा", "Related chalisa")}
              image={pictures[id]}
              onPress={() => go("chalisa", id)}
            />
          )}
          {collection && (
            <Entry
              title={readingsTitle[lang]}
              subtitle={
                collection.mantra.title[lang] +
                " · " +
                collection.stotra.title[lang]
              }
              image={pictures.jap}
              onPress={() => go("readings", id)}
            />
          )}
        </>
      )}
    </View>
  );
}
