import type { Language } from "../data/catalog";
export async function scheduleReminder(
  _time: string,
  _lang: Language,
  _previous: string | null,
) {
  if (
    !("Notification" in window) ||
    (await Notification.requestPermission()) !== "granted"
  )
    throw new Error("permission");
  return "browser-daily";
}
export async function removeReminder(_id: string) {}
