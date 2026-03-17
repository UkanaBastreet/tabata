import { useEffect, useState } from "react";
import Panel from "./Panel";
import { ITimer } from "../types";
import TimersList from "./TimerList";
import { speak } from "../utils";

const Tabata = () => {
  const [timers, setTimers] = useState<ITimer[]>([
    { id: 1, duration: 30, time: 0 },
    { id: 2, duration: 30, time: 0 },
  ]);
  const [isRunning, setIsRunning] = useState(false);

  function setTime(id: number, duration: number) {
    setTimers((prevTimers) =>
      prevTimers.map((timer) =>
        timer.id === id ? { ...timer, duration } : timer,
      ),
    );
  }

  function AddTimer() {
    const newId =
      timers.length > 0 ? Math.max(...timers.map((t) => t.id)) + 1 : 1;
    setTimers([...timers, { id: newId, duration: 30, time: 0 }]);
  }

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTimers((prevTimers) => {
          const timer = prevTimers.find((t) => t.time < t.duration);
          if (!timer) {
            setIsRunning(false);
            return prevTimers;
          }
          return prevTimers.map((t) => {
            if (t.id === timer.id) {
              return { ...t, time: t.time + 1 };
            }
            return t;
          });
        });
      }, 1000);
    } else if (!isRunning && interval) {
      clearInterval(interval);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning]);

  function start() {
    speak("старт!");
    setIsRunning(true);
  }
  function stop() {
    speak("стоп!");
    setIsRunning(false);
  }
  function reset() {
    speak("сброс!");
    setIsRunning(false);
    setTimers(timers.map((timer) => ({ ...timer, time: 0 })));
  }

  return (
    <div>
      <TimersList
        timers={timers}
        setTime={setTime}
        isRunning={isRunning}
        addTimer={AddTimer}
      />
      <Panel
        isRunning={isRunning}
        start={start}
        stop={stop}
        reset={reset}
      />
    </div>
  );
};


export default Tabata;
