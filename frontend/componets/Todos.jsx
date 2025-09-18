// This component accepts an array of todos...

export function Todos({todos}) {
  return <div>
    {todos.map(function(todo) {
        return <div>
            <h1>{todo.title}</h1>
            <h3>{todo.description}</h3>
            <button>{todo.completed=== true ? "Complete" : "Mark as complete"}</button>
        </div>
    })}
  </div>;
}
