import { useMemo, useState } from "react";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState(0);
  function expensiveTask(num) {
    console.log("working on Deamand!");
    for (let i = 0; i < 1000000000; i++) { }
    return num * 2;
  }
  let doubleVale = useMemo(() => expensiveTask(value), [value]);
  return (
    <>
      <div>
        <div>
          {count}:{doubleVale}
        </div>
        <br />
        <br />
        <input
          type="number"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
        />
        <br />
        <br />
        <br />
        <button
          onClick={() => {
            setCount(count + 1);
          }}
        >
          +
        </button>
      </div>
    </>
  );
}
export default App;
