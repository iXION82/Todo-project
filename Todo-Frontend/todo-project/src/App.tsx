import { useState } from "react"
import { Todo } from "./pages/todo"
import './App.css'

type notetype={
  value:string,
  status:boolean,
  _id:string
}
function App() {
  const [notes,setNotes]=useState<notetype[]>([]);
  return (
    <>
      <Todo
        notes={notes}
        setNotes={setNotes}
      />
    </>
  )
}

export default App
