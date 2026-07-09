import React, { createContext, useState } from 'react'
import Usecontexttt from './Usecontexttt';

const dai=createContext();

const Usecontext = ({children}) => {


  const[state,setstate]=useState("boss")
  const[data,setdata]=useState('vaishnav')

  

  return (
    <div>
      <dai.Provider value={{state,data}}>

      {children}

      </dai.Provider>
      
    </div>
  )
}

export default Usecontext

export{dai}
