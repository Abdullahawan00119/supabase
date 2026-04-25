import React, { useEffect, useRef, useState } from 'react'
import { supabase } from './Config/Supabse';

function App() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [todos, setTodos] = useState([])
  //  Read Todos
  useEffect(() => {
    fatchData()
  }, [])
  const fatchData = async () => {
    const { data, error } = await supabase
      .from("Todos")
      .select("*")
      .order('created_at', { ascending: false })

    if (error) {
      console.log("You got an error", error);
      alert("you got an error")
    } else {
      setTodos(data)
      console.log(data);


    }
  }
  // Deleted Todo
  const deleteTodo = async (id) => {
    // if(!window.confirm("Are you confirm to delete")) return
    const { error } = await supabase
      .from("Todos")
      .delete()
      .eq("id", id)
    if (error) {
      console.log("you got an error", error);
    } else {
      setTodos(todos.filter(todo => todo.id !== id))
    }
  }
  // Edit Todo
  const editTodo = (id) => {
     const {error} = supabase
     .from("Todos")
     .update({
      
     })
     
  }

  //  Create Todos
  const Submit = async (e) => {
    e.preventDefault()
    console.log(title);
    console.log(desc);
    const { data, error } = await supabase
      .from("Todos")
      .insert([{ Title: title, Desc: desc }])
      .select()

    if (error) {
      console.log("you got an error ", error);
      alert("You got an error")
    } else {
      // setTitle("");
      // setDesc("")
    }



  }
  return (
    <>
      <form onSubmit={Submit}>
        <input type="text" placeholder='Enter the Todo Title' onChange={(e) => setTitle(e.target.value)} />
        <textarea type="text" placeholder='Enter the Todo Description' onChange={(e) => setDesc(e.target.value)} />
        <button type='submit'>Add</button>
      </form>

      {todos.length > 0 ? todos.map((item) => {
        return <div key={item.id}>
          <div>
            <h1>{item.Title}</h1>
            <h1>{item.Desc}</h1>
          </div>
          <div>
            <button onClick={() => deleteTodo(item.id)} >Delete</button>
            <button onClick={() => editTodo(item.id)}>Edit</button>
          </div>

        </div>
      }) : <h1>No todo Found</h1>}

    </>
  )
}

export default App