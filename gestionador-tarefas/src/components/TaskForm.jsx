import React from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { styles } from "../styles/styles";
import { TEXTS } from "../utils/constants";

export default function TaskForm({
  text,
  setText,
  isEditing,
  onSubmit,
  hasCompleted,
  onClearCompleted,
}) {
  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder={TEXTS.placeholder}
        value={text}
        onChangeText={setText}
        onSubmitEditing={onSubmit}
      />
      <TouchableOpacity style={styles.addButton} onPress={onSubmit}>
        <Text style={styles.addButtonText}>
          {isEditing ? TEXTS.update : TEXTS.add}
        </Text>
      </TouchableOpacity>

      {hasCompleted && (
        <TouchableOpacity style={styles.clearButton} onPress={onClearCompleted}>
          <Text style={styles.clearButtonText}>{TEXTS.clearDone}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
