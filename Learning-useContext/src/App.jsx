import { createContext, useState } from "react";
import "./App.css";
import ChildA from "./components/ChildA";
// Step1: Create-Context
const UserContext = createContext();
const ThemeContext = createContext();
// Step2: Wrap All-The Child Inside The Provider
// Step3: PassValue
// Step4: Consumer k Andar-Jakar Consume Karlo
function App() {
  const [user, setUser] = useState({ Name: "Priyanshu Yadav", Age: 25 });
  const [theme, setTheme] = useState("light");
  return (
    <>
      <UserContext.Provider value={{user,setUser}}>
        <ThemeContext.Provider value={{theme,setTheme}}>
          <div id="container" style={{backgroundColor:theme==="light"?"beige":"royalblue"}}>
            <ChildA />
          </div>
        </ThemeContext.Provider>
      </UserContext.Provider>
    </>
  );
}
export default App;
export { UserContext };
export { ThemeContext };
