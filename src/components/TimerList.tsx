import { FC, memo } from "react";
import { ITimer } from "../types";
import Timer from "./Timer";
import AddTimerButton from "./AddTimerButton";

interface TimersListProps {
  timers: ITimer[];
  setTime: (id: number, time: number) => void;
  isRunning: boolean;
  addTimer: () => void;
}
const TimersList: FC<TimersListProps> = ({
  timers,
  setTime,
  isRunning,
  addTimer,
}) => {
  return (
    <div>
      {timers.map((timer) => (
        <Timer
          key={timer.id}
          timer={timer}
          setTime={setTime}
          isRunning={isRunning}
        />
      ))}
      {isRunning ? (
        <button style={{ visibility: "hidden" }}>1</button>
      ) : (
        <AddTimerButton setTimers={addTimer} />
      )}
    </div>
  );
};
const MemoizedTimersList = memo(TimersList);
export default MemoizedTimersList;
