import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  const [todos, settodos] = useState([
    {
      title: "full stack course",
      description: "Frontend + Backend",
      completed: false,
    },
    {
      title: "DSA",
      description: "Data Structures And Algorithms",
      completed: true,
    },
    {
      title: "WEB3",
      description: "demanding course",
      completed: true,
    },
  ]);

  return (
    <div>
      {todos.map(function (t) {
        return <Todo title={t.title} description={t.description} />;
      })}
    </div>
  );
}

function Todo(props) {
  return (
    <div>
      <h1>{props.title}</h1>
      <h2>{props.description}</h2>
    </div>
  );
}

export default App;
