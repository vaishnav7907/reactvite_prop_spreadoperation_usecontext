import React, { useState } from 'react'
import Arrayprpschild from './Arrayprpschild'

const Arrayprops = () => {

    const[data,setdata]=useState(
        [
            {name:"sajid sirrrr"},

            {age:35},

            {place:"thoothukudi"}
        ]
    )

    

  return (
    <div>
         
        
      <Arrayprpschild  memory={data}/>
    </div>
  )
}

export default Arrayprops
