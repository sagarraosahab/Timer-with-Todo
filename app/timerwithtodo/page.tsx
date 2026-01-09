"use client";

import Header from "@/components/common/Header";
import GroupButton from "@/components/common/GroupButton";
import { TimePage } from "@/components/common/TimePage";
import TodoList from "@/components/common/TodoList";
import { motion } from "framer-motion";

const TimerTodo: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 overflow-hidden">
      <Header />

      <motion.main
        initial={{ opacity: 0, y: 60 }}   // start from bottom
        animate={{ opacity: 1, y: 0 }}    // move to original position
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        className="
          flex flex-col items-center justify-center
          gap-6 pt-20
          px-4 py-6
        "
      >
        <TimePage />
        <GroupButton />
        <TodoList />
      </motion.main>
    </div>
  );
};

export default TimerTodo;
