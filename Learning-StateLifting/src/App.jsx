import { useState } from "react"
import Card from "./components/Card"

function App() {
  const[name,setName]=useState('')
return (
    //CreateState
    //ManageState
    //ChangeState
    //Sabhi Child me state ko Sync Karwadunga
    <div>
       <Card title="Card1" name={name} setName={setName} />
       <h2>Name state Variable ki value inside App: <span>{name}</span>
        </h2>
        <Card title="Card2" name={name} setName={setName} />
       <h2>Name state Variable ki value inside App: <span>{name}</span>
        </h2>
    </div>
)
}

export default App
