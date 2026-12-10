import React, { useEffect, useRef } from "react";
import {
  Animated,
  View,
  Text,
  Pressable,
  StyleSheet,
  TextStyle,
  ViewStyle,
  StyleProp,
  Image,
  Platform,
} from "react-native";
import { Icon } from "./Art";
import { useStore } from "../services/state";
export const C = {
  bg: "#fbf5e9",
  paper: "#fffaf0",
  ink: "#402220",
  maroon: "#471b20",
  gold: "#d5ad63",
  muted: "#795f50",
  line: "#e5d6b9",
  orange: "#9d571e",
};
export const row: ViewStyle = { flexDirection: "row", alignItems: "center" };
export const panel: ViewStyle = {
  borderWidth: 1,
  borderColor: C.line,
  backgroundColor: C.paper,
  borderRadius: 14,
};
export function Txt({
  children,
  size = 15,
  color = C.ink,
  serif = false,
  bold = false,
  style,
  lines,
}: {
  children: React.ReactNode;
  size?: number;
  color?: string;
  serif?: boolean;
  bold?: boolean;
  style?: StyleProp<TextStyle>;
  lines?: number;
}) {
  return (
    <Text
      numberOfLines={lines}
      style={[
        {
          color,
          fontFamily: serif ? "DevSerif" : bold ? "DevMedium" : "DevSans",
          fontSize: size,
          lineHeight: Math.round(size * 1.6),
          includeFontPadding: false,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
export function Tap({
  children,
  onPress,
  style,
  label,
  disabled = false,
  selected,
}: {
  children: React.ReactNode;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  label?: string;
  disabled?: boolean;
  selected?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, selected }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed, hovered }: any) => [
        style,
        { opacity: disabled ? 0.48 : pressed ? 0.78 : hovered ? 0.93 : 1 },
      ]}
    >
      {children}
    </Pressable>
  );
}
export function Button({
  text,
  onPress,
  icon,
  light = false,
  quiet = false,
  disabled = false,
}: {
  text: string;
  onPress: () => void;
  icon?: string;
  light?: boolean;
  quiet?: boolean;
  disabled?: boolean;
}) {
  const color = quiet ? C.maroon : light ? "#492410" : "#fff7e3";
  return (
    <Tap
      onPress={onPress}
      disabled={disabled}
      style={[
        row,
        {
          alignSelf: "flex-start",
          gap: 9,
          minHeight: 44,
          paddingHorizontal: 18,
          paddingVertical: 7,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: quiet ? C.line : light ? "#efc780" : C.maroon,
          backgroundColor: quiet ? C.paper : light ? "#efc477" : C.maroon,
        },
      ]}
    >
      {icon && <Icon name={icon} size={18} color={color} />}
      <Txt bold size={15} color={color}>
        {text}
      </Txt>
    </Tap>
  );
}
export function Round({
  icon,
  label,
  onPress,
  dark = false,
  active = false,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  dark?: boolean;
  active?: boolean;
}) {
  return (
    <Tap
      label={label}
      onPress={onPress}
      style={{
        height: 41,
        width: 41,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: dark ? "#855044" : C.line,
        borderRadius: 22,
        backgroundColor: dark ? "#57262a" : C.paper,
      }}
    >
      <Icon
        name={icon}
        size={19}
        fill={active}
        color={dark ? "#f4d395" : C.maroon}
      />
    </Tap>
  );
}
export function Heading({
  title,
  sub,
  action,
  onAction,
}: {
  title: string;
  sub?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View
      style={[
        row,
        { justifyContent: "space-between", gap: 10, marginBottom: 12 },
      ]}
    >
      <View style={{ flex: 1 }}>
        <Txt serif size={25}>
          {title}
        </Txt>
        {sub && (
          <Txt size={13} color={C.muted}>
            {sub}
          </Txt>
        )}
      </View>
      {action && onAction && (
        <Tap onPress={onAction} style={[row, { gap: 6, minHeight: 42 }]}>
          <Txt size={13} bold color={C.orange}>
            {action}
          </Txt>
          <Icon name="arrow" size={16} color={C.orange} />
        </Tap>
      )}
    </View>
  );
}
export function Choice({
  text,
  active,
  onPress,
}: {
  text: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Tap
      onPress={onPress}
      selected={active}
      style={{
        paddingHorizontal: 15,
        paddingVertical: 8,
        minHeight: 39,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: active ? C.maroon : C.line,
        backgroundColor: active ? C.maroon : C.paper,
      }}
    >
      <Txt size={14} color={active ? C.paper : C.ink}>
        {text}
      </Txt>
    </Tap>
  );
}
export function Entry({
  image,
  title,
  subtitle,
  onPress,
}: {
  image: number;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Tap
      onPress={onPress}
      style={[panel, row, { padding: 11, gap: 13, minHeight: 91 }]}
    >
      <Image
        source={image}
        style={{ height: 66, width: 66, borderRadius: 10 }}
      />
      <View style={{ flex: 1 }}>
        <Txt serif size={19} lines={2}>
          {title}
        </Txt>
        <Txt size={13} color={C.muted} lines={2}>
          {subtitle}
        </Txt>
      </View>
      <Icon name="next" size={16} />
    </Tap>
  );
}
export function Fade({ children }: { children: React.ReactNode }) {
  const opacity = useRef(new Animated.Value(0.7)).current;
  useEffect(() => {
    const a = Animated.timing(opacity, {
      toValue: 1,
      duration: 220,
      useNativeDriver: Platform.OS !== "web",
    });
    a.start();
    return () => a.stop();
  }, [opacity]);
  return <Animated.View style={{ opacity }}>{children}</Animated.View>;
}
export function Back({ onPress }: { onPress: () => void }) {
  const { t } = useStore();
  return (
    <Tap
      onPress={onPress}
      style={[
        row,
        { gap: 4, alignSelf: "flex-start", minHeight: 44, marginBottom: 6 },
      ]}
    >
      <Icon name="back" size={16} />
      <Txt size={14}>{t("वापस", "Back")}</Txt>
    </Tap>
  );
}
export const fill = StyleSheet.absoluteFillObject;
