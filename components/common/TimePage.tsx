"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { tick, setSeconds } from "@/feature/timerSlice"; 

export const TimePage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { seconds, status } = useSelector((state: RootState) => state.timer);

  useEffect(() => {
    const savedTime = localStorage.getItem("timerSeconds");
    if (savedTime) {
      dispatch(setSeconds(Number(savedTime)));
    }
  }, [dispatch]);


  useEffect(() => {
    const interval = setInterval(() => dispatch(tick()), 1000);
    return () => clearInterval(interval);
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("timerSeconds", seconds.toString());
  }, [seconds]);

  const formatTime = (s: number) => new Date(s * 1000).toISOString().substr(11, 8);

  return (
    <div className="text-center">
      <div className="text-7xl font-bold text-orange-500">{formatTime(seconds)}</div>
      <p className="mt-2 text-sm text-gray-400">Status: {status}</p>
    </div>
  );
};
