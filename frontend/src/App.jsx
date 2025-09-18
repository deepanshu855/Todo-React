import { useState } from "react";
import { CreateTodo } from "../componets/CreateTodo";
import { Todos } from "../componets/Todos";

function App() {
  // State
  const [todos, setTodos] = useState([]);

  async function getTodos() {
    const res = await fetch("http://localhost:3000/todos");
    const json = await res.json();
    setTodos(json.todos);
  }
  getTodos();

  return (
    <>
      <CreateTodo></CreateTodo>
      <Todos todos={todos}></Todos>
    </>
  );
}

export default App;
