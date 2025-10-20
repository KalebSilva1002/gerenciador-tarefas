import { useMemo, useState } from "react";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  const pendingCount = useMemo(
    () => tasks.filter(t => !t.completed).length,
    [tasks]
  );

  const addOrUpdateTask = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (editingId) {
      setTasks(prev =>
        prev.map(t => (t.id === editingId ? { ...t, text: trimmed } : t))
      );
      setEditingId(null);
      setText("");
      return;
    }

    const task = {
      id: Date.now().toString(),
      text: trimmed,
      completed: false,
      time: new Date().toLocaleTimeString(),
    };
    setTasks(prev => [task, ...prev]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const startEdit = (id, value) => {
    setEditingId(id);
    setText(value);
  };

  const removeTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed));
  };

  return {
    tasks,
    text,
    setText,
    editingId,
    pendingCount,
    addOrUpdateTask,
    toggleTask,
    startEdit,
    removeTask,
    clearCompleted,
  };
}
