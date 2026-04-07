import { useState } from "react"
function Button() { 
   const[count, setCount]=useState(0)
   return(
    <button className="btn" onClick={() => setCount(count+1)}>
        Tıklandı:{count}
    </button>
   )
}
export default Button