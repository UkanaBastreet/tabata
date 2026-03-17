import React, { FC } from "react";

interface TimerProps {
  timer: {
    id: number;
    duration: number;
    time: number;
  };
  isRunning: boolean;
  setTime?: (id: number, time: number) => void;
}

const Timer: FC<TimerProps> = ({ timer, setTime, isRunning }) => {
  const { duration, time } = timer;
  const handleIncrement = () => {
    if (setTime) {
      setTime(timer.id, duration + 10);
    }
  };

  const handleDecrement = () => {
    if (setTime) {
      setTime(timer.id, Math.max(0, duration - 10));
    }
  };

  return (
    <div className="Timer">
      <button onClick={handleDecrement} disabled={isRunning}>
        -10
      </button>
      <b>{new Date((duration - time) * 1000).toISOString().substr(14, 5)}</b>
      <button onClick={handleIncrement} disabled={isRunning}>
        +10
      </button>
    </div>
  );
};

export default Timer;
