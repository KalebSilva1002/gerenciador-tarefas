import React from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import Header from "./src/components/Header";
import TaskForm from "./src/components/TaskForm";
import TaskList from "./src/components/TaskList";
import useTasks from "./src/hooks/useTasks";
import useAnimations from "./src/hooks/useAnimations";
import { styles } from "./src/styles/styles";

export default function App() {
  const {
    tasks,
    text,
    setText,
    editingId,
    pendingCount,
    addOrUpdateTask,
    toggleTask,
    startEdit,
    removeTask,
    clearCompleted
  } = useTasks();

  const { getAnim, animateIn, animateOut } = useAnimations();

  const removeWithAnimation = (id) => {
    animateOut(id, () => removeTask(id));
  };

  const clearCompletedAnimated = () => {
    tasks.filter(t => t.completed).forEach(t =>
      animateOut(t.id, () => removeTask(t.id))
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Header pendingCount={pendingCount} />
      <View style={styles.formWrapper}>
        <TaskForm
          text={text}
          setText={setText}
          isEditing={!!editingId}
          onSubmit={addOrUpdateTask}
          hasCompleted={tasks.some(t => t.completed)}
          onClearCompleted={clearCompletedAnimated}
        />
      </View>
      <TaskList
        tasks={tasks}
        getAnim={getAnim}
        animateIn={animateIn}
        onToggle={toggleTask}
        onEdit={startEdit}
        onDelete={removeWithAnimation}
      />
    </KeyboardAvoidingView>
  );
}
