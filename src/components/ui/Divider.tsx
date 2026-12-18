import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

import { useTheme } from "@/providers/ThemeProvider";

interface DividerProps {
  style?: StyleProp<ViewStyle>;
}

const Divider = ({ style }: DividerProps) => {
  const { colors } = useTheme();

  return <View style={[styles.divider, { backgroundColor: colors.border }, style]} />;
};

const styles = StyleSheet.create({
  divider: {
    height: StyleSheet.hairlineWidth,
    width: "100%",
  },
});

export default Divider;
