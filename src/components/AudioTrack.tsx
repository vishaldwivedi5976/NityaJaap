import { Corners } from "./Art";
import React, { useState } from "react";
import { View, Linking } from "react-native";
import { usePlayer, usePlayerStatus } from "../services/player";
import { useStore } from "../services/state";
import { Txt, Tap, Button, C, panel, row } from "./UI";
import { audioTracks } from "../data/audio";
export function clockTime(n: number) {
  const s = Math.floor(Math.max(0, n || 0));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
export function AudioTrack({ track }: { track: typeof audioTracks.ganesha }) {
  const { t, lang } = useStore(),
    player = usePlayer(track.asset),
    status = usePlayerStatus(player);
  const [bar, setBar] = useState(1),
    [error, setError] = useState(false);
  const duration = status.duration || 0,
    pos = status.currentTime || 0;
  return (
    <View style={[panel, { padding: 16, gap: 8 }]}>
      <Corners ornate />
      <Txt bold>{track.title[lang]}</Txt>
      <View style={[row, { gap: 14 }]}>
        <Button
          icon={status.playing ? "pause" : "play"}
          text={status.playing ? t("रोकें", "Pause") : t("सुनें", "Play")}
          onPress={async () => {
            try {
              setError(false);
              if (status.playing) player.pause();
              else {
                if (duration && pos >= duration - 0.2) await player.seekTo(0);
                await player.play();
              }
            } catch {
              setError(true);
            }
          }}
        />
        <View
          style={{ flex: 1 }}
          onLayout={(e) => setBar(e.nativeEvent.layout.width)}
        >
          <View
            accessibilityRole="adjustable"
            accessibilityLabel={t("ऑडियो प्रगति", "Audio progress")}
            accessibilityValue={{
              min: 0,
              max: Math.floor(duration),
              now: Math.floor(pos),
            }}
            accessibilityActions={[
              { name: "increment" },
              { name: "decrement" },
            ]}
            onAccessibilityAction={(e) =>
              void player.seekTo(
                Math.max(
                  0,
                  Math.min(
                    duration,
                    pos + (e.nativeEvent.actionName === "increment" ? 5 : -5),
                  ),
                ),
              )
            }
            onStartShouldSetResponder={() => true}
            onResponderGrant={(e) =>
              void player.seekTo(
                Math.max(0, Math.min(1, e.nativeEvent.locationX / bar)) *
                  duration,
              )
            }
            style={{ height: 30, justifyContent: "center" }}
          >
            <View
              pointerEvents="none"
              style={{ height: 5, backgroundColor: C.line, borderRadius: 3 }}
            >
              <View
                style={{
                  height: 5,
                  width: `${duration ? Math.min(100, (pos / duration) * 100) : 0}%`,
                  backgroundColor: C.orange,
                  borderRadius: 3,
                }}
              />
            </View>
          </View>
        </View>
        <Txt size={12}>
          {clockTime(pos)} / {clockTime(duration)}
        </Txt>
      </View>
      <Tap onPress={() => void Linking.openURL(track.source)}>
        <Txt size={12} color={C.muted}>
          {track.credit}
        </Txt>
      </Tap>
      {error && (
        <Txt>{t("ऑडियो चल नहीं सका।", "Audio could not be played.")}</Txt>
      )}
    </View>
  );
}
