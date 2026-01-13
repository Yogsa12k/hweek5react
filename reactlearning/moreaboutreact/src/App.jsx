import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from "react"

function App() {
  const [title , setTitle] = useState('Yogesh')
  return (
    <div>
          <button onClick={function(){
            setTitle("my name is " + Math.random())          
          }} >click to change </button>

          <Header title = {title}></Header>
          <Header title = "Sursa"></Header>
          <Header title = "Tuksa"></Header>
          <Header title = "Narsa"></Header>
          <Header title = "Bhatsa"></Header>
    </div>  
  )
} 

const Header =   React.memo(function Header({title}){
    return <div>
     {title}
  </div>
 })

export default App
