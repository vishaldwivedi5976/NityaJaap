import React from "react";
import { View } from "react-native";
import Svg, { Path, Circle, G } from "react-native-svg";
const paths: Record<string, string> = {
  home: "M3 11 12 3l9 8 M5 10v11h5v-7h4v7h5V10",
  "home-solid": "M3 11 12 3l9 8h-2v10h-5v-7h-4v7H5V11z",
  jap: "M14 4c5 3 5 10 1 13-3 3-10 1-11-3 M15 17l2 3m-1-1 3-2 3 4-4 2z",
  aarti:
    "M3 14h18c-1 5-5 7-9 7s-8-2-9-7z M7 11c3 1 5-2 4-5 3 2 3 5 6 5 M12 10c-2-2-1-5 2-8 0 3 3 4 2 7",
  lotus:
    "M12 21C5 21 2 16 1 11c5 0 8 2 11 7 3-5 6-7 11-7-1 5-4 10-11 10z M12 18c-5-5-4-9 0-15 4 6 5 10 0 15z M8 15C5 13 4 9 5 6c2 1 4 2 5 4m4 0 5-4c1 3 0 7-3 9",
  bell: "M5 16c2-2 2-3 2-7a5 5 0 0 1 10 0c0 4 0 5 2 7l1 1H4z M10 20q2 3 4 0 M12 2v2",
  heart: "M12 21 3.8 13C-1 6 6 0 12 7c6-7 13-1 8.2 6z",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  next: "m9 5 7 7-7 7",
  back: "m15 5-7 7 7 7",
  sun: "M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  cal: "M3 6h18v15H3z M3 10h18 M7 3v5m10-5v5 M7 14h2m3 0h2m3 0h1",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  book: "M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2z M12 6v15",
  clock: "M12 6v6l4 3",
  search: "M16 16l5 5",
  play: "m8 4 12 8-12 8z",
  pause: "M8 4v16m8-16v16",
  reset: "M4 9a8 8 0 1 1 0 7M3 3v7h7",
  check: "m4 12 5 5L20 6",
  share: "M12 15V2m-5 5 5-5 5 5 M5 11v10h14V11",
  user: "M3 21c1-8 17-8 18 0",
  history: "M3 9a9 9 0 1 1 0 7 M2 4v6h6 M12 7v6l4 2",
  sound: "M2 9h4l6-5v16l-6-5H2z M16 8c3 3 3 5 0 8m3-11c5 4 5 10 0 14",
  globe: "M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20z",
  settings: "M4 6h16M4 12h16M4 18h16",
  down: "m6 9 6 6 6-6",
};
export function Icon({
  name,
  size = 22,
  color = "#652a29",
  fill = false,
}: {
  name: string;
  size?: number;
  color?: string;
  fill?: boolean;
}) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d={paths[name] || paths.lotus} fill={fill ? color : "none"} />
      {name === "sun" && <Circle cx="12" cy="12" r="4.7" />}
      {name === "clock" && <Circle cx="12" cy="12" r="9" />}
      {name === "search" && <Circle cx="10" cy="10" r="7" />}
      {name === "user" && <Circle cx="12" cy="7" r="4" />}
      {name === "globe" && <Circle cx="12" cy="12" r="10" />}
      {name === "jap" &&
        [
          [4, 12],
          [4, 8],
          [6, 5],
          [10, 3],
          [14, 4],
        ].map(([x, y]) => (
          <Circle key={x + "-" + y} cx={x} cy={y} r="1.65" fill={color} />
        ))}
      {name === "settings" &&
        [
          [8, 6],
          [16, 12],
          [10, 18],
        ].map(([x, y]) => <Circle key={x} cx={x} cy={y} r={2} fill={color} />)}
    </Svg>
  );
}
export function Mandala({
  size = 220,
  color = "#bb8950",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      stroke={color}
      strokeWidth=".8"
    >
      {Array.from({ length: 24 }, (_, i) => (
        <G key={i} rotation={i * 15} origin="100,100">
          <Path d="M100 13Q81 42 100 58Q119 42 100 13z M100 24Q89 43 100 51Q111 43 100 24z M100 60Q90 66 100 80Q110 66 100 60z" />
          <Circle cx="100" cy="9" r="1.6" />
        </G>
      ))}
      {[19, 39, 43, 78, 94, 98].map((r) => (
        <Circle key={r} cx="100" cy="100" r={r} />
      ))}
    </Svg>
  );
}
export function Corners({
  ornate = false,
  lotus = false,
}: {
  ornate?: boolean;
  lotus?: boolean;
}) {
  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: ornate ? 2 : 9,
        left: ornate ? 2 : 9,
        right: ornate ? 2 : 9,
        bottom: ornate ? 2 : 9,
        borderColor: ornate ? "#d5ad6370" : "#d9ad6260",
        borderWidth: 1,
        borderRadius: 12,
      }}
    >
      {[
        [false, false],
        [false, true],
        [true, false],
        [true, true],
      ].map(([bottom, right], i) => (
        <View
          key={i}
          style={{
            position: "absolute",
            ...(bottom ? { bottom: 0 } : { top: 0 }),
            ...(right ? { right: 0 } : { left: 0 }),
            transform: [
              { scaleX: right ? -1 : 1 },
              { scaleY: bottom ? -1 : 1 },
            ],
          }}
        >
          <Svg
            width={ornate ? 22 : 35}
            height={ornate ? 22 : 35}
            viewBox="0 0 36 36"
            fill="none"
            stroke={ornate ? "#b68033" : "#d6aa63"}
            strokeWidth={ornate ? 1.6 : 1}
          >
            <Path d="M1 33V14Q1 1 14 1h19M4 25V14Q4 4 14 4h11M7 18Q17 20 18 7Q9 7 7 18z M8 8l7 7" />
            <Circle cx="24" cy="4" r="1.3" />
          </Svg>
        </View>
      ))}
      {lotus && (
        <View style={{ position: "absolute", alignSelf: "center", top: -11, backgroundColor: "#fffaf0" }}>
          <Svg width={42} height={21} viewBox="0 0 42 21" fill="none" stroke="#b68033" strokeWidth={1.25}>
            <Path d="M21 17C16 12 17 6 21 2C25 6 26 12 21 17ZM21 17C14 17 10 12 10 7C15 7 18 9 19 13M21 17C28 17 32 12 32 7C27 7 24 9 23 13M21 17Q14 21 8 14M21 17Q28 21 34 14M1 11L4 8L7 11L4 14ZM35 11L38 8L41 11L38 14Z" />
          </Svg>
        </View>
      )}
    </View>
  );
}
