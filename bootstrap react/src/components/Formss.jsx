import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const Formss = () => {

    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [num, setNum] = useState("")

    const changenum = (event) => {
        setNum(event.target.value)
    }




    const changepass = (event) => {
        setPass(event.target.value)
    }


    const changevalue = (event) => {

        setEmail(event.target.value)

    }

    const submitbtnn = (event) => {

        event.preventDefault()
        console.log(email);
        console.log(pass);
        console.log(num);
        
    }

    return (
        <div>

            <Form onSubmit={submitbtnn}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" placeholder="Enter email" value={email} onChange={changevalue} />
                    <Form.Text className="text-muted">
                        We'll never share your email with anyone else.
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Password" value={pass} onChange={changepass} />
                </Form.Group>

                <Form.Group className='mb3' controlId='formbasicNumber'>
                 <Form.Label>Phone number</Form.Label>
                 <Form.Control type="number" placeholder="Enter Phone Number" value={num} onChange={changenum} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicCheckbox">
                    <Form.Check type="checkbox" label="Check me out" />
                </Form.Group>
                <Button variant="primary" type="submit">
                    Submit
                </Button>
            </Form>

        </div>
    )
}

export default Formss
