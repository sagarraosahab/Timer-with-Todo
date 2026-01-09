"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useState } from "react";
import { addTask } from "@/feature/timerSlice";

const formatTime = (s: number) =>
  `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(
    Math.floor((s % 3600) / 60)
  ).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const TodoList = () => {
  const logs = useSelector((state: RootState) => state.timer.todos);
  const dispatch = useDispatch<AppDispatch>();
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (!task.trim()) return;
    dispatch(addTask(task));
    setTask("");
  };

  return (
    <div
      className="
        w-full max-w-xl
        lg:w-[30%]
        bg-black/30 backdrop-blur-sm
        rounded-2xl p-5 sm:p-6
        border border-white/10
      "
    >
      <h2 className="text-center text-xl text-white mb-4">
        Activity Log
      </h2>

    
      <div
        className="
          grid grid-cols-1 gap-3
          sm:grid-cols-[1fr_auto]
          mb-4
        "
      >
        <Input
          placeholder="Add your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          disabled={logs.length > 0}
          className="text-white"
        />

        <Button
          onClick={handleAdd}
          disabled={logs.length > 0}
          variant="outline"
        >
          + Add Task
        </Button>
      </div>

     
      <ul
        className="
          space-y-2
          max-h-[240px] sm:max-h-[300px]
          overflow-auto
        "
      >
        {logs.length === 0 ? (
          <li className="text-center text-gray-600 text-sm">
            No activity yet
          </li>
        ) : (
          logs.map((log) => (
            <li
              key={log.id}
              className="
                bg-gray-800/60
                p-3 rounded-lg
                text-sm
              "
            >
              <div className="text-white">
                {log.action}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Time: {formatTime(log.time)} | Status: {log.status}
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TodoList;
