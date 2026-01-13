import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [todo, setTodos] = useState("")

return (
  <>
<Todos></Todos>
   </>
  )
}
let title;
let desc;
  function Todos(){
    return <div>
  <input id = "one " type = "text" placeholder='enter title' onChange={function(e){
 title = e.target.value

  }} ></input><br/>

  <input id='two' type = "text" placeholder='enter description' onChange={function(e){
    desc = e.target.value;
  }}></input><br/>
  <button onClick={function (){
    return <div>
      {/* {console.log('clicked')} */}
      {/* {console.log(title)}
      
      {console.log(desc)} */}
    {title}
    {desc}
</div>
  }}
  >click to render todos</button>
  
    </div>
  }

export default App
