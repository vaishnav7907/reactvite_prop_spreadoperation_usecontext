import React from 'react'

const Arrayprpschild = ({ memory }) => {


    const a = memory

    return (
        <div>


            {a.map((mm) => (
                <div>
                   <h1>{mm.name}</h1> 

                   <h1>{mm.age}</h1>
                   <h1>{mm.place}</h1>

                </div>

                
            ))}
        </div>
    )
}

export default Arrayprpschild
