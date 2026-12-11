import React, { useState } from "react";
import { View, TextInput, Platform } from "react-native";
import { byMantra, deities, week, meditations, aartis } from "../data/catalog";
import { dateKey, useStore } from "../services/state";
import { useNav } from "../services/routes";
import { scheduleReminder, removeReminder } from "../services/reminders";
import {
  Back,
  Button,
  C,
  Choice,
  Entry,
  Heading,
  Tap,
  Txt,
  panel,
  row,
} from "../components/UI";
import { Corners, Icon } from "../components/Art";
import { Calendar, useToday } from "./Home";
const field = {
  borderWidth: 1,
  borderColor: C.line,
  borderRadius: 8,
  fontFamily: "DevSans",
  color: C.ink,
  backgroundColor: C.paper,
  padding: 10,
  minHeight: 44,
};
export function Settings() {
  const { lang, t, data, update } = useStore(),
    { back, go } = useNav(),
    s = data.settings;
  const [name, setName] = useState(s.name),
    [time, setTime] = useState(s.reminder),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function remind(enable: boolean) {
    if (busy) return;
    if (enable && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
      setMessage(t("समय HH:MM प्रारूप में लिखें।", "Enter the time as HH:MM."));
      return;
    }
    setBusy(true);
    try {
      const id = enable
        ? await scheduleReminder(time, lang, s.notificationId)
        : null;
      if (!enable && s.notificationId) await removeReminder(s.notificationId);
      update((st) => ({
        ...st,
        settings: {
          ...st.settings,
          reminder: enable ? time : st.settings.reminder,
          notificationId: id,
        },
      }));
      setMessage(
        enable
          ? t("स्मरण सहेजा गया।", "Reminder saved.")
          : t("स्मरण बंद है।", "Reminder disabled."),
      );
    } catch {
      setMessage(
        t(
          "स्मरण सेट नहीं हो सका। डिवाइस की सूचना अनुमति जाँचें।",
          "Could not schedule the reminder. Check notification permissions.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <View
      style={{ maxWidth: 700, width: "100%", alignSelf: "center", gap: 14 }}
    >
      <Back onPress={back} />
      <Heading title={t("मेरी साधना", "My practice")} />
      <View style={[panel, { padding: 18, gap: 10 }]}>
        <Corners ornate />
        <Txt serif size={20}>
          {t("नाम", "Name")}
        </Txt>
        <TextInput
          style={field}
          value={name}
          onChangeText={setName}
          maxLength={40}
          accessibilityLabel={t("आपका नाम", "Your name")}
          placeholder={t("आपका नाम", "Your name")}
          placeholderTextColor={C.muted}
        />
        <Button
          quiet
          text={t("नाम सहेजें", "Save name")}
          onPress={() => {
            update((st) => ({
              ...st,
              settings: { ...st.settings, name: name.trim() },
            }));
            setMessage(t("नाम सहेजा गया।", "Name saved."));
          }}
        />
      </View>
      <View style={[panel, { padding: 18, gap: 10 }]}>
        <Corners ornate />
        <Txt serif size={20}>
          {t("भाषा", "Language")}
        </Txt>
        <View style={[row, { gap: 8 }]}>
          {(["hi", "en"] as const).map((l) => (
            <Choice
              key={l}
              text={l === "hi" ? "हिन्दी" : "English"}
              active={lang === l}
              onPress={() => {
                update((st) => ({
                  ...st,
                  settings: { ...st.settings, language: l },
                }));
                setMessage("");
              }}
            />
          ))}
        </View>
      </View>
      <View style={[panel, { padding: 18, gap: 10 }]}>
        <Corners ornate />
        <Txt serif size={20}>
          {t("दैनिक स्मरण", "Daily reminder")}
        </Txt>
        <Txt size={13} color={C.muted}>
          {(s.notificationId
            ? t("चालू", "Enabled") + " · " + s.reminder
            : t("बंद", "Off")) +
            " · " +
            t("स्थानीय समय", "Local time")}
          {Platform.OS === "web"
            ? t(" · ब्राउज़र खुला रखें", " · Keep this tab open")
            : ""}
        </Txt>
        <TextInput
          accessibilityLabel={t("स्मरण समय", "Reminder time")}
          style={[field, { maxWidth: 130 }]}
          value={time}
          onChangeText={setTime}
          maxLength={5}
          placeholder="07:00"
        />
        <View style={[row, { gap: 8, flexWrap: "wrap" }]}>
          <Button
            disabled={busy}
            text={t("स्मरण सहेजें", "Save reminder")}
            icon="bell"
            onPress={() => void remind(true)}
          />
          {s.notificationId && (
            <Button
              disabled={busy}
              quiet
              text={t("बंद करें", "Turn off")}
              onPress={() => void remind(false)}
            />
          )}
        </View>
      </View>
      {message && <Txt>{message}</Txt>}
      {(["history", "favorites"] as const).map((p, i) => (
        <Tap
          key={p}
          onPress={() => go(p)}
          style={[panel, row, { padding: 15, gap: 12 }]}
        >
          <Corners ornate />
          <Icon name={i ? "heart" : "history"} />
          <View style={{ flex: 1 }}>
            <Txt bold>
              {i
                ? t("मेरे प्रिय", "Favorites")
                : t("साधना इतिहास", "Practice history")}
            </Txt>
          </View>
          <Icon name="next" size={16} />
        </Tap>
      ))}
    </View>
  );
}
export function History() {
  const { data, t, lang } = useStore(),
    { back } = useNav(),
    days = Object.keys(data.history).sort().reverse();
  const sum = (h: Record<string, number>) =>
    Object.values(h).reduce((a, b) => a + b, 0);
  const totals = [
    [t("आज के जप", "Chants today"), sum(data.history[dateKey()] ?? {})],
    [
      t("कुल जप", "Lifetime chants"),
      days.reduce((n, d) => n + sum(data.history[d]), 0),
    ],
    [
      t("ध्यान मिनट", "Meditation minutes"),
      data.sessions.reduce((n, r) => n + r.minutes, 0),
    ],
  ];
  return (
    <View
      style={{ gap: 14, maxWidth: 780, width: "100%", alignSelf: "center" }}
    >
      <Back onPress={back} />
      <Heading title={t("साधना इतिहास", "Practice history")} />
      <View style={[row, { gap: 8 }]}>
        {totals.map(([label, n]) => (
          <View key={label} style={[panel, { flex: 1, padding: 10 }]}>
            <Corners ornate />
            <Txt serif size={28}>
              {n}
            </Txt>
            <Txt size={13}>{label}</Txt>
          </View>
        ))}
      </View>
      {!days.length && !data.sessions.length && (
        <Txt color={C.muted}>
          {t(
            "जप और पूर्ण ध्यान सत्र यहाँ दिखाई देंगे।",
            "Your chants and completed meditations will appear here.",
          )}
        </Txt>
      )}
      {Array.from(new Set([...days, ...data.sessions.map((s) => s.date)]))
        .sort()
        .reverse()
        .map((date) => (
          <View key={date} style={[panel, { padding: 15, gap: 7 }]}>
            <Corners ornate />
            <Txt bold>
              {new Date(date + "T12:00:00").toLocaleDateString(
                lang === "hi" ? "hi-IN" : "en-IN",
                { dateStyle: "long" },
              )}
            </Txt>
            {Object.entries(data.history[date] ?? {}).map(([id, n]) => (
              <Txt key={id}>
                {byMantra[id]?.category[lang] ?? id} · {n} {t("जप", "chants")}
              </Txt>
            ))}
            {data.sessions
              .filter((s) => s.date === date)
              .map((s) => (
                <Txt key={s.id}>
                  {meditations.find((m) => m.id === s.practice)?.name[lang]} ·{" "}
                  {s.minutes} {t("मिनट", "min")}
                </Txt>
              ))}
          </View>
        ))}
    </View>
  );
}
export function WeekScreen() {
  const now = useToday(),
    [selected, pick] = useState(now.getDay()),
    { lang, t } = useStore(),
    { go, back } = useNav(),
    w = week[selected],
    d = deities[w.id],
    m = byMantra[w.id],
    a = aartis.find((a) => a.id === w.id)!,
    med = meditations.find((s) => s.id === w.dhyan)!;
  return (
    <View style={{ gap: 14 }}>
      <Back onPress={back} />
      <Heading title={t("साप्ताहिक भक्ति", "Weekly devotion")} />
      <Calendar selected={selected} onSelect={pick} />
      <Entry
        title={w.name[lang] + " · " + d.name[lang]}
        image={d.image}
        subtitle={d.intro[lang]}
        onPress={() => go("deity", d.id)}
      />
      <View style={[panel, { padding: 18, gap: 8 }]}>
        <Corners ornate />
        <Txt serif size={24}>
          {m.text}
        </Txt>
        <Txt>{m.meaning[lang]}</Txt>
        <Txt size={13}>
          {t("अनुशंसित जप", "Recommended chants")} · {m.count}
        </Txt>
        <Button
          text={t("जप आरंभ करें", "Start Jap")}
          icon="jap"
          onPress={() => go("counter", m.id)}
        />
      </View>
      <Entry
        title={a[lang]}
        image={d.image}
        subtitle={t("दिन की आरती", "Aarti of the day")}
        onPress={() => go("lyrics", a.id)}
      />
      <Entry
        title={med.name[lang]}
        image={med.image}
        subtitle={t("अनुशंसित ध्यान", "Recommended meditation")}
        onPress={() => go("meditation", med.id)}
      />
    </View>
  );
}
