import React from 'react'
import { useState } from 'react'

const Spreadoperationtest = () => {

    const[first,setfirst]=useState([{name:"yamal", club:"barcelona"}])

    const clickbutt=()=>{
       setfirst((ok)=>{
        return{...ok,name:"messi"}
       })
    }

    


  return (
    <div>
      
       {first.name}
      <button onClick={clickbutt}>click</button>
    </div>
  )
}

export default Spreadoperationtest
