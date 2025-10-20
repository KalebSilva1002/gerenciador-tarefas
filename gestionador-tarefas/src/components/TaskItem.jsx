import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { styles } from "../styles/styles";

export default function TaskItem({ item, getAnim, animateIn, onToggle, onEdit, onDelete }) {
  const anim = getAnim(item.id);

  useEffect(() => {
    // anima ao montar (inclui novos itens)
    const t = setTimeout(() => animateIn(item.id), 60);
    return () => clearTimeout(t);
  }, []);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [50, 0] });

  return (
    <Animated.View style={[styles.item, { opacity: anim, transform: [{ translateY }] }]}>
      <TouchableOpacity style={styles.itemContent} onPress={() => onToggle(item.id)}>
        <View style={[styles.checkbox, item.completed && styles.checkboxDone]}>
          {item.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>

        <View style={styles.textBox}>
          <Text style={[styles.taskText, item.completed && styles.taskTextDone]}>{item.text}</Text>
          <Text style={styles.timestamp}>{item.time}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionBtn, styles.editBtn]} onPress={() => onEdit(item.id, item.text)}>
          <Text style={styles.actionText}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.delBtn]} onPress={() => onDelete(item.id)}>
          <Text style={styles.actionText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}
