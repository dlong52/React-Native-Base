import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";

export type IconName = React.ComponentProps<typeof Ionicons>["name"];
export type IconProps = React.ComponentProps<typeof Ionicons>;

const Icon = ({ name, ...rest }: IconProps) => {
  return <Ionicons name={name} {...rest} />;
};

export default Icon;
