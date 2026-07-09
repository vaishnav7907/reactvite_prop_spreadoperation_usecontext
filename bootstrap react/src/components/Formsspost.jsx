import axios from 'axios';
import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const Formsspost = () => {



const[Email,setEmail]=useState(" ")
const[Password,setPassword]=useState("")

const onchangeemail=(event)=>{

    setEmail(event.target.value)

}

const onchangepaass=(event)=>{

    setPassword(event.target.value)

}


const onsubmitt= async (event)=>{
    event.preventDefault()
    const response = await axios.post("https://attendance-backend-03td.onrender.com/adminlogin",{Email,Password})
    console.log(response.data);
    
    
    
}



  return (
    <div>
      <Form onSubmit={onsubmitt}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" value={Email}   onChange={onchangeemail}/>
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" value={Password} onChange={onchangepaass}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
        <Form.Check type="checkbox" label="Check me out" />
      </Form.Group>
      <Button variant="primary" type="submit" >
        Submit
      </Button>
    </Form>
    </div>
  )
}

export default Formsspost
