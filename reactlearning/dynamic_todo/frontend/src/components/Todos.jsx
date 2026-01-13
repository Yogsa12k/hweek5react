export function Todos({todo}){    
    // useEffect(() => {
    //     return () => {
    //         alert('Unmounted')
    //     }
    // } , [])

    return <div>
       {todo.map(function (val) {
        return <div>
            <h1>{val.title}</h1>
            <h2>{val.description}</h2>
            <h3>{val.id}</h3>
            </div>
       })}
    </div>
}