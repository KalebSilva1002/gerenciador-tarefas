import { StyleSheet } from "react-native";
import { COLORS } from "../utils/constants";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingTop: 60,
  },

  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.subtext,
    textAlign: "center",
    marginTop: 5,
  },

  formWrapper: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  input: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  clearButton: {
    backgroundColor: COLORS.muted,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  clearButtonText: {
    color: COLORS.subtext,
    fontSize: 14,
  },

  list: { flex: 1 },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  item: {
    backgroundColor: COLORS.white,
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  itemContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxDone: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "bold",
  },
  textBox: { flex: 1 },
  taskText: { fontSize: 16, color: COLORS.text },
  taskTextDone: { textDecorationLine: "line-through", color: COLORS.subtext },
  timestamp: { fontSize: 12, color: COLORS.timestamp, marginTop: 2 },

  actions: { flexDirection: "row" },
  actionBtn: { padding: 8, borderRadius: 6, marginLeft: 8 },
  editBtn: { backgroundColor: COLORS.info },
  delBtn: { backgroundColor: COLORS.danger },
  actionText: { fontSize: 16 },

  emptyWrap: { alignItems: "center", paddingVertical: 40 },
  emptyText: { textAlign: "center", color: COLORS.subtext, fontSize: 16, lineHeight: 24 },
});
