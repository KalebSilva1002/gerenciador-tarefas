import React from "react";
import { View, Text } from "react-native";
import { styles } from "../styles/styles";
import { TEXTS } from "../utils/constants";

export default function Header({ pendingCount }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{TEXTS.title}</Text>
      <Text style={styles.subtitle}>
        {pendingCount} {TEXTS.pendingSuffix}
      </Text>
    </View>
  );
}
