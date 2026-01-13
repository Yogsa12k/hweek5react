import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
    <Mybutton count = {count} setCount = {setCount}> </Mybutton>
    <Mybutton count = {count * 10} setCount = {setCount}> </Mybutton>
    </div>
  )
  
  
  function Mybutton(props){
    function onclickerfunc(){
      props.setCount(props.count + 1)
    }
    
    return <button onClick = {onclickerfunc}>
      Counter {props.count}
    </button>
    }
    
  }

export default App
