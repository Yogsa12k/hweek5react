
function App() {
  
  return (
    <>
    <button onClick={clicker}>click to render all the todos</button>
    <Todos></Todos>
    </>
  )

 async function clicker(){
   console.log(req)
   const json = await req.json()
   console.log(json)
  }

  return <div>
hi
  </div>
}
function Todos(){
return <div>
 
</div>
}

export default App
