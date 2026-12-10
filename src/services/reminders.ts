import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import type { Language } from "../data/catalog";
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});
export async function scheduleReminder(
  time: string,
  lang: Language,
  previous: string | null,
) {
  if (Platform.OS === "android")
    await Notifications.setNotificationChannelAsync("practice", {
      name: "Daily practice",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  const permission = await Notifications.requestPermissionsAsync();
  if (!permission.granted) throw new Error("permission");
  const [hour, minute] = time.split(":").map(Number);
  const id = await Notifications.scheduleNotificationAsync({
    identifier: "japsadhna-daily",
    content: {
      title: "JapSadhna",
      body:
        lang === "hi"
          ? "आपकी दैनिक साधना का समय हो गया है।"
          : "It is time for your daily practice.",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
      channelId: "practice",
    },
  });
  if (previous && previous !== id)
    await Notifications.cancelScheduledNotificationAsync(previous);
  return id;
}
export async function removeReminder(id: string) {
  await Notifications.cancelScheduledNotificationAsync(id);
}
