import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  const [value, thisisfuncnameandnamecanbeanything] = useState(0) // state variable of react

  function onClicker(){
    console.log(value+1)
    thisisfuncnameandnamecanbeanything(value + 1)
  }

  return (
    <div>
     <button onClick = {onClicker}>
      Counter{value}
     </button>
    </div>
  )
}


export default App
