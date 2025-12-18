import { useState, useEffect, useRef } from "react";
import ActivityButton from "./ActivityButton";

function App() {
  const [activity, setActivity] = useState("None");
  const [seconds, setSeconds] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setSeconds(0);
  }, [activity]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>Activity Focus Tracker</h1>

      <input
        ref={inputRef}
        placeholder="Type activity name..."
      />

      <p>
        Current activity: <strong>{activity}</strong>
      </p>

      <p>
        Time focused: <strong>{seconds}</strong> seconds
      </p>

      <ActivityButton
        label="React Practice"
        onSelect={() => setActivity("React Practice")}
      />

      <ActivityButton
        label="Gym"
        onSelect={() => setActivity("Gym")}
      />
    </div>
  );
}

export default App;
