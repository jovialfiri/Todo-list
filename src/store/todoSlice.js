import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        title: action.payload,
        status: "Pending",
      });
    },
    toggleStatus: (state, action) => {
      const task = state.tasks[action.payload];
      if (task) {
        task.status = task.status === "Pending" ? "Done" : "Pending";
      }
    },
    deleteTask: (state, action) => {
      state.tasks.splice(action.payload, 1);
    },
  },
});

export const { addTask, toggleStatus, deleteTask } = todoSlice.actions;
export default todoSlice.reducer;
