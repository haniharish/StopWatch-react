import { useState } from "react";
import "./App.css";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  let timer;

  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
      timer = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }
  };

  const stop = () => {
    setIsRunning(false);
    clearInterval(timer);
  };

  const reset = () => {
    setIsRunning(false);
    setSeconds(0);
    clearInterval(timer);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>⏱ Stopwatch</h1>
      <h2>{seconds}s</h2>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
