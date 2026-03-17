import React, { FC } from "react";
interface PanelProps {
  start: () => void;
  stop: () => void;
  reset: () => void;
  isRunning: boolean;
}
const Panel: FC<PanelProps> = ({ isRunning, start, stop, reset }) => {
  return (
    <div className="Panel">
      {isRunning ? (
        <button onClick={stop}>Stop</button>
      ) : (
        <button onClick={start}>Start</button>
      )}
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default Panel;
