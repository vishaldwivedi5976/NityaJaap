import { useEffect, useMemo, useState } from "react";
import { Asset } from "expo-asset";

export function usePlayer(source: number | string) {
  const player = useMemo(() => {
    const media = new Audio(Asset.fromModule(source).uri);
    media.preload = "auto";
    return {
      media,
      get loop() {
        return media.loop;
      },
      set loop(value: boolean) {
        media.loop = value;
      },
      get volume() {
        return media.volume;
      },
      set volume(value: number) {
        media.volume = value;
      },
      async play() {
        try {
          await media.play();
        } catch (error) {
          // A pause or navigation can cancel an outstanding browser play request.
          if (!(error instanceof DOMException && error.name === "AbortError"))
            throw error;
        }
      },
      pause: () => media.pause(),
      async seekTo(seconds: number) {
        if (Number.isFinite(media.duration))
          media.currentTime = Math.min(media.duration, Math.max(0, seconds));
      },
    };
  }, [source]);
  useEffect(
    () => () => {
      player.pause();
      player.media.removeAttribute("src");
      player.media.load();
    },
    [player],
  );
  return player;
}
export function usePlayerStatus(player: ReturnType<typeof usePlayer>) {
  const read = () => ({
    duration: player.media.duration || 0,
    currentTime: player.media.currentTime,
    playing: !player.media.paused && !player.media.ended,
  });
  const [status, setStatus] = useState(read);
  useEffect(() => {
    const update = () => setStatus(read());
    const events = [
      "timeupdate",
      "loadedmetadata",
      "play",
      "pause",
      "ended",
      "seeked",
    ];
    events.forEach((e) => player.media.addEventListener(e, update));
    update();
    return () =>
      events.forEach((e) => player.media.removeEventListener(e, update));
  }, [player]);
  return status;
}
