import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
function App() {
  const [data1, setData1] = useState(0);
  const [data2, setData2] = useState(0);
  function SendData1(Rcv) {
    setData1(Rcv);
  }
  function SendData2(Rcv) {
    setData2(Rcv);
  }
  return (
    <>
      <h1>Counter One</h1>
      <div className="Container">
        <div className="Count">{data1}</div>
        <Button text="+" onClick={SendData1} />
      </div>
      <h1>Counter Two</h1>
      <div className="Container">
        <div className="Count">{data2}</div>
        <Button text="+" onClick={SendData2} />
      </div>
    </>
  );
}
export default App;
