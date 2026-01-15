import { useState, useEffect } from 'react';
import './todo.css';
import api from '../api/axios'

type NoteType = {
  value: string
  status: boolean
  _id: string
}
type TodoProps = {
  notes: NoteType[]
  setNotes: React.Dispatch<React.SetStateAction<NoteType[]>>
}


export function Todo({ notes, setNotes }: TodoProps) {
  const [inputText, setInput] = useState<string>('');
  async function getNotes() {
    try {
      console.log("NOTES:", notes);
      const response = await api.get<NoteType[]>("/");
      setNotes(response.data);
      console.log("NOTES:", notes);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getNotes();
  }, []);

  async function createNotes(inputText: string) {
    try {
      const create = await api.post("/", {
        value: inputText,
        status: false,
      })
      console.log(create.data);//temp data to test
    } catch (error) {
      console.log(error)
    }
  }

  function saveInput(event: React.ChangeEvent<HTMLInputElement>) {
    setInput(event.target.value);
  }
  async function CheckTheKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && inputText !== '') {
      await createNotes(inputText);
      await getNotes();
      setInput('');
    }
  }
  async function changeState(item: NoteType) {
    try {
          const state: boolean = item.status ? false : true;
          await api.put(`/${item._id}`, {
            "status": state,
          })
          getNotes();
        }catch(error){
          console.log(error);
        }
  }
  async function deleteTask(item: NoteType) {
    try {
          await api.delete(`/delete/${item._id}`)
          getNotes();
        }catch(error){
          console.log(error);
        }
  }
return (
  <div
    className='todo-cont'
  >
    <div
      className='heading'
    ><h1>Todo-List</h1></div>
    <input
      id='take-input'
      className='input'
      value={inputText}
      onChange={saveInput}
      onKeyDown={CheckTheKey}
      placeholder='Enter Tasks'
    />
    {notes.map((item: NoteType) => (
      <div key={item._id}
        className='notes-cont'
      >
        <div
          className={item.status ? "UndoneTxt" : "DoneTxt"}
        >
          {item.value}
        </div>
        <div>
          <button
            className={item.status ? "Undone" : "Done"}
            onClick={() => {
              changeState(item);
            }}
          >{item.status ? "Undone" : "Done"}</button>
          <button
            className='remove'
            onClick={()=>{
              deleteTask(item);
            }}
          >Remove</button>
        </div>
      </div>

    ))}
  </div>
);
}