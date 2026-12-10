import React from "react";
import { View, useWindowDimensions } from "react-native";
import Svg, {
  Defs,
  Ellipse,
  Image as SvgImage,
  Mask,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";
import { pictures } from "../data/catalog";
import { Corners } from "./Art";
import { C, Txt, row } from "./UI";

type Section = "jap" | "aarti" | "dhyan";

function BannerArt({ page, size }: { page: Section; size: number }) {
  const mala = page === "jap";
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessible={false}>
      <Defs>
        <RadialGradient id="scene" cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="45%" stopColor="white" />
          <Stop offset="78%" stopColor="white" stopOpacity={0.78} />
          <Stop offset="100%" stopColor="white" stopOpacity={0} />
        </RadialGradient>
        {mala && (
          <RadialGradient id="strand" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="70%" stopColor="white" stopOpacity={0} />
            <Stop offset="77%" stopColor="white" />
            <Stop offset="94%" stopColor="white" />
            <Stop offset="100%" stopColor="white" stopOpacity={0} />
          </RadialGradient>
        )}
        <Mask
          id="artwork"
          x={0}
          y={0}
          width={100}
          height={100}
          maskUnits="userSpaceOnUse"
        >
          {mala ? (
            <>
              <Ellipse
                cx={50}
                cy={40.5}
                rx={40.5}
                ry={40.5}
                fill="url(#strand)"
              />
              <Ellipse cx={48.7} cy={86} rx={9} ry={16} fill="url(#scene)" />
            </>
          ) : (
            <Rect width={100} height={100} fill="url(#scene)" />
          )}
        </Mask>
      </Defs>
      <SvgImage
        href={
          mala ? require("../../assets/rudraksha-mala.png") : pictures[page]
        }
        x={0}
        y={0}
        width={100}
        height={100}
        preserveAspectRatio={mala ? "xMidYMid meet" : "xMidYMid slice"}
        mask="url(#artwork)"
      />
    </Svg>
  );
}

export function LibraryBanner({
  page,
  title,
  intro,
}: {
  page: Section;
  title: string;
  intro: string;
}) {
  const { width } = useWindowDimensions();
  const size = Math.min(124, Math.round((width - 80) * 0.33));
  return (
    <View
      style={[
        row,
        {
          borderRadius: 15,
          backgroundColor: C.maroon,
          overflow: "hidden",
          minHeight: 148,
          paddingHorizontal: 24,
          paddingVertical: 22,
          gap: 12,
        },
      ]}
    >
      <View style={{ flex: 1 }}>
        <Txt serif size={width < 360 ? 27 : 32} color={C.paper}>
          {title}
        </Txt>
        <Txt size={14} color="#edd8b6">
          {intro}
        </Txt>
      </View>
      <BannerArt page={page} size={size} />
      <Corners />
    </View>
  );
}
