import React from "react";
import { View, Text } from "react-native";
import { styles } from "../styles/styles";
import { TEXTS } from "../utils/constants";

export default function EmptyList() {
  return (
    <View style={styles.emptyWrap}>
      <Text style={styles.emptyText}>{TEXTS.empty}</Text>
    </View>
  );
}
