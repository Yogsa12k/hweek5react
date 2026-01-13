import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { CreateTodo } from './components/Createtodo'
import { Todos } from './components/Todos'

function App() {

  const [Todo, setTodos] = useState([]);
  
    useEffect( e=>{
        fetch("http://localhost:3000/todos")
        .then(async function(res){
          const json = await res.json();
          setTodos(json.allTodos)
        })  
    } , []) 
  
 
   
  return <div>
       <CreateTodo> </CreateTodo> 
       <Todos todo = {Todo}></Todos>
    </div>
}



export default App
