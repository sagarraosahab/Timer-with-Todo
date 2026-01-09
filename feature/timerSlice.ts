import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TimerStatus = "idle" | "running" | "paused" | "reset";

export interface ActivityLog {
  id: number;
  action: string;
  time: number;
  status: TimerStatus;
}

interface TimerState {
  seconds: number;
  status: TimerStatus;
  todos: ActivityLog[];
}

const initialState: TimerState = {
  seconds: 0,
  status: "idle",
  todos: [],
};

const timerSlice = createSlice({
  name: "timer",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<string>) {
    
      if (state.todos.length === 0 && action.payload.trim()) {
        state.todos.push({
          id: Date.now(),
          action: action.payload,
          time: state.seconds,
          status: "idle",
        });
      }
    },
    start(state) {
      state.status = "running";
      if (state.todos.length > 0) {
        state.todos[0].status = "running"; 
        state.todos[0].time = state.seconds;
        state.todos[0].action = `Started: ${state.todos[0].action}`;
      }
    },
    stop(state) {
      state.status = "paused";
      if (state.todos.length > 0) {
        state.todos[0].status = "paused";
        state.todos[0].time = state.seconds;
        state.todos[0].action = `Paused: ${state.todos[0].action}`;
      }
    },
    resume(state) {
      state.status = "running";
      if (state.todos.length > 0) {
        state.todos[0].status = "running";
        state.todos[0].time = state.seconds;
        state.todos[0].action = `Resumed: ${state.todos[0].action}`;
      }
    },
    reset(state) {
      state.seconds = 0;
      state.status = "reset";
      if (state.todos.length > 0) {
        state.todos[0].status = "reset";
        state.todos[0].time = state.seconds;
        state.todos[0].action = `Reset: ${state.todos[0].action}`;
      }
    },
    tick(state) {
      if (state.status === "running") {
        state.seconds += 1;
        if (state.todos.length > 0) {
          state.todos[0].time = state.seconds; 
        }
      }
    },
    setSeconds(state, action: PayloadAction<number>) {
      state.seconds = action.payload;
      if (state.todos.length > 0) {
        state.todos[0].time = state.seconds;
      }
    },
  },
});

export const { addTask, start, stop, resume, reset, tick, setSeconds } =
  timerSlice.actions;
export default timerSlice.reducer;
