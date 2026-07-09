import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './bootstraap.css'
import { dai } from './Usecontext';


const Bootstraap = () => {


    const [statee, setstate] = useState([])

    const apii = async () => {

        const recieve = await axios.get("https://dummyjson.com/carts");
        console.log(recieve.data.carts);

        setstate(recieve.data.carts)



    }

     const{state,data}=useContext(dai)

    useEffect(() => {
        apii()
    }, [])



    return (
        <div className='abhiiii' >

            <h1>{state}</h1>

            <h2>{data}</h2>


            {statee.map((you) => (
                <div  >



                    {you.products.map((data) => (

                        <div >

                            <Card style={{ width: '18rem' }}>
                                <Card.Body >
                                    <Card.Img variant="top" src={data.thumbnail} />


                                    <Card.Title>{data.title}</Card.Title>

                                    <Card.Text>
                                        <p>quantity : {data.quantity}</p>
                                    </Card.Text>

                                    <Button variant="primary">{you.total}</Button>

                                </Card.Body>
                            </Card>
                        </div>

                    ))}




                </div>
            ))}

        </div>
    )
}

export default Bootstraap
