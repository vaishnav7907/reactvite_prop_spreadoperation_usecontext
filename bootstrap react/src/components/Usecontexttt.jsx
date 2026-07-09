import React, { useContext } from 'react'
import Usecontext, { dai } from './Usecontext'

const Usecontexttt = () => {

    const{state,data}=useContext(dai)
  return (
    <div>
     <h1 style={{fontSize:'5rem'}}>{state}</h1> 
     
      <h1 style={{fontSize:'5rem'}}>{data}</h1>
    </div>
  )
}

export default Usecontexttt
