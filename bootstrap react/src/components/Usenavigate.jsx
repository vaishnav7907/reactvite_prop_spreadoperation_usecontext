import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Usenavigate = () => {
const vyshnav = useNavigate()
const {name} = useParams()

const buttNClicked = () => {
    vyshnav('/boot')
}


    return (
        <div>


           <button onClick={buttNClicked}>click</button>
           <h1>{name}</h1>


        </div>
    )
}

export default Usenavigate
