import React, { useState, useEffect } from 'react';
function TimerComponent() {
  const [seconds, setSeconds] = useState(0);
  // It Will Run Only First Render
  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("Timer Executed")
      setSeconds(prevSeconds => prevSeconds + 1);
    }, 1000);

    return () => {
      console.log("Time to Stop")
      clearInterval(intervalId);
    };
  },[]);

  return (
    <div>
      <h1>Seconds: {seconds}</h1>
    </div>
  );
}

export default TimerComponent;
