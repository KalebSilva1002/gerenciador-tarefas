import React from "react";
import { FlatList } from "react-native";
import TaskItem from "./TaskItem";
import EmptyList from "./EmptyList";
import { styles } from "../styles/styles";

export default function TaskList({ tasks, getAnim, animateIn, onToggle, onEdit, onDelete }) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskItem
          item={item}
          getAnim={getAnim}
          animateIn={animateIn}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
      style={styles.list}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={<EmptyList />}
    />
  );
}
