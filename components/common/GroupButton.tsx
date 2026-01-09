"use client";

import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { start, stop, resume, reset } from "@/feature/timerSlice";
import { Coffee } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const GroupButton = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { status, todos } = useSelector((state: RootState) => state.timer);

  const hasTask = todos.length > 0;

  return (
    <div
      className="
        grid grid-cols-2 gap-3
        sm:flex sm:gap-4
        items-center justify-center
      "
    >
      {/* Start */}
      {status === "idle" && (
        <Button
          onClick={() => dispatch(start())}
          disabled={!hasTask}
          className="col-span-2 sm:col-auto disabled:cursor-not-allowed"
        >
          Start
        </Button>
      )}

      {/* Pause / Resume */}
      {(status === "running" || status === "paused") && (
        <Button
          onClick={() =>
            dispatch(status === "running" ? stop() : resume())
          }
          className="col-span-2 sm:col-auto"
        >
          {status === "running" ? "Pause" : "Resume"}
        </Button>
      )}

      {/* Reset */}
      <Button
        onClick={() => dispatch(reset())}
        className="col-span-1 sm:col-auto"
      >
        Reset
      </Button>

      {/* Take Break Dialog */}
      {status === "running" && (
        <Dialog>
          <DialogTrigger asChild>
            <Button
              className="
                col-span-1 sm:col-auto
                flex gap-2 text-orange-500
                hover:text-orange-400
              "
            >
              <Coffee size={14} />
              Take break
            </Button>
          </DialogTrigger>

          <DialogContent
            className="
              bg-black border border-white/10
              rounded-2xl p-6
              w-[95vw] max-w-md
            "
          >
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-orange-500 text-lg font-semibold">
                <Coffee size={18} />
                Take a break?
              </DialogTitle>

              <DialogDescription className="mt-2 text-sm text-gray-400">
                How long would you like to take a break?
              </DialogDescription>
            </DialogHeader>

            {/* Break options */}
            <div
              className="
                grid gap-4 mt-6
                grid-cols-1
                sm:grid-cols-2
              "
            >
              {[
                { time: "5 min", label: "Quick break" },
                { time: "10 min", label: "Short break" },
                { time: "30 min", label: "Long break" },
                { time: "Pause", label: "No timer" },
              ].map((item) => (
                <button
                  key={item.time}
                  className="
                    group flex flex-col items-center justify-center
                    rounded-xl border border-white/10
                    bg-white/5 p-5
                    transition-all duration-200
                    hover:border-orange-500/50
                    hover:bg-orange-500/10
                    active:scale-95
                    focus:outline-none focus:ring-2 focus:ring-orange-500/40
                  "
                >
                  <p className="text-white font-semibold text-lg">
                    {item.time}
                  </p>
                  <p className="text-xs text-gray-400 group-hover:text-orange-400">
                    {item.label}
                  </p>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default GroupButton;
