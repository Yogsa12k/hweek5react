import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  const [todos, settodos] = useState([
  ]);
  console.log('app got called') 

  function addingtodos() {
    console.log('addingtodos got called')

    // settodos([...todos , {
    //   title : "title of todo" , description : "desc. of the todo"
    // }])
    let newtodos = [];
    for (let i = 0; i < todos.length; i++) {
      newtodos.push(todos[i]);
    }
    newtodos.push({
      title: "The title",
      description: "The Description",
    });
    settodos(newtodos);
  }

  return (
    <div>
      <button onClick={addingtodos}>add a random todo</button>
      {todos.map(function (t) {
        return <Todo title={t.title} description={t.description} />;
      })}
      {/* <Darktheme todos={todos} /> */}
    </div>
  );
}

// function Darktheme(props) {                       THIS FUNCTION WILL
//   console.log("darktheme got called")             MAKE THE TODOS DARK
//   return (                                        SIMPLY ADD SOME CSS
//     <div>
//       {props.todos.map(function (todo) {
//         return (
//           <div style={{ background: "black", color: "white" }}>
//             {" "}
//             <Todo title={todo.title} description={todo.description} />
//           </div>
//         );
//       })}
//     </div>
//   );
// }

function Todo(props) {
  return (
    <div>
      <h1>{props.title}</h1>
      <h2>{props.description}</h2>
    </div>
  );
}

export default App;
