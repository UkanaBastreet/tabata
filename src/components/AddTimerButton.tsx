const AddTimerButton: React.FC<{ setTimers: () => void }> = ({
  setTimers,
}) => {
  return <button onClick={setTimers}>Add Timer</button>;
};

export default AddTimerButton;