
import {useState} from "react";
export function CreateTodo(){
    const [title , Settitle] = useState("")
    const [description , Setdescription] = useState("")
    let timeout;

    function onclicker(){
        console.log("inside the onclicker")
        clearInterval(timeout);
        timeout = setTimeout(function (){
            console.log('inside settimeout')
            return
        },2000)
    }

    return <div> 

        <input style={ {padding : 10 , margin : 5}} type="text" placeholder="title"
         onChange={    
             function(e){
                 console.log('inside the function log')
                 onclicker()
                 console.log('onclicker hit')
                 const value = e.target.value
                 console.log(value)
                 Settitle(e.target.value)
                    }
            }
            
                /> <br/>

                <input style = {{padding : 10 , margin : 5}} type="text" placeholder="description" 
                onChange={function(e){
            const value = e.target.value
            console.log(value)
            Setdescription(e.target.value)
        }}
        /> <br/>

        <button style = {{margin : 5}}
         onClick={ () => {

             {console.log(title)}
             {console.log(description)}

             fetch("http://localhost:3000/todo", {
                method : "POST",
                body : JSON.stringify({
                    title : title,
                    description : description
                }),
                
                headers : {
                    "Content-Type" : "application/json"
                }
            })
            
            .then(async function(val){
                const json = await val.json
                alert("Todo Created")
            })
            
        }}

        >Add Todo
            </button>    
    </div>
}
