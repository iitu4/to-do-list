import React, {useState, useEffect} from 'react'
import supabase from "./helper/supabaseClient.js"
import './App.css'

function App() {
  const [todos, setTodos] = useState([]);
  const[title, setTitle] = useState("");
  
  useEffect(() => {
    fetchTodos();
  }, []);
  async function fetchTodos() {
    const {data, error} = await supabase.from("todos").select("*").order("created_at", {ascending: true});
    if (error) console.error(error);
    else setTodos(data);
  }
  async function addTodos() {
    if (!title.trim()) return;
    const {error} = await supabase.from("todos").insert([{title, completed: false}]);
    if (error) {
      console.error(error);
    } else {
      setTitle("");
      fetchTodos();
      
    }
  }

  async function completeTodo(id) {
    await supabase.from("todos").update({completed: true}).eq("id", id);
    fetchTodos();
    
  }

  async function deleteTodo(id) {
    await supabase.from("todos").delete().eq("id", id);
    fetchTodos();
    
  }

  async function updateTodo(id, newTitle) {
    await supabase.from("todos").update({title: newTitle}).eq("id", id);
    fetchTodos();
    
  }
  return (
    <div className="app-container">
    <h1 className="app-title">📝 To-Do App</h1>
  
    {/* Input Section */}
    <div className="input-section">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task"
        className="task-input"
      />
      <button onClick={addTodos} className="add-btn">Add</button>
    </div>
  
    {/* Incomplete Tasks */}
    <h2 className="section-title">Incomplete Tasks</h2>
    <div className="task-list">
      {todos.filter(t => !t.completed).map(todo => (
        <div key={todo.id} className="task-card">
          <span>{todo.title}</span>
          <div className="task-buttons">
            <button onClick={() => completeTodo(todo.id)} className="complete-btn">Complete</button>
            <button onClick={() => updateTodo(todo.id, prompt("New title:", todo.title))} className="update-btn">Update</button>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">Delete</button>
          </div>
        </div>
      ))}
    </div>
  
    {/* Completed Tasks */}
    <h2 className="section-title">Completed Tasks</h2>
    <div className="task-list">
      {todos.filter(t => t.completed).map(todo => (
        <div key={todo.id} className="task-card completed">
          <span>{todo.title}</span>
          <button onClick={() => deleteTodo(todo.id)} className="delete-btn">Delete</button>
        </div>
      ))}
    </div>
  </div>
  );
}

export default App


