import {useState} from "react"

function App(){

const [count , setCount] = useState(0)

function onclickchanger(){
	setCount(count + 1)
}

return (
    <div>
	<button onClick = {onclickchanger} > counter {count} </button>
	</div>
)
}
export default App