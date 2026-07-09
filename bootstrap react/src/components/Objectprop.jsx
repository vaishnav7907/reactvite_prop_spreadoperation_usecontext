import React, { useState } from 'react'
import Objectchildprop from './Objectchildprop'

const Objectprop = () => {
      const [state, setstate] = useState("niyas")

  return (
    <div>

      
      <Objectchildprop  me={state}/>

      
    </div>
  )
}

export default Objectprop
