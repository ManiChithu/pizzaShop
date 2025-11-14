import React from 'react'
import { Button, Form } from 'react-bootstrap';
import { Container } from 'react-bootstrap'
import './Form.css';

export default function Forms() {
  return (
    <div>
      {/* <Container className='mt-4 w-25 border p-4'>
        <h3>Registration Page</h3>
        <Form>
            <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" placeholder="enter a name"></Form.Control>
            </Form.Group>
            <Form.Group>
            <Form.Label>email</Form.Label>
            <Form.Control type="email" placeholder="enter a email"></Form.Control>
            </Form.Group>
            <Form.Group>
            <Form.Label>password</Form.Label>
            <Form.Control type="password" placeholder="enter a password"></Form.Control>
            </Form.Group>
            <Form.Group>
            <Form.Label>Mobile No:</Form.Label>
            <Form.Control type="number" placeholder="enter a number"></Form.Control>
            </Form.Group>
            <div className='p-3'>
            <Button className='w-100'>Register</Button>
            </div>
        </Form>
      </Container> */}
      <Container className='w-50 border'>
        <h1 className='text-success text-center ' >Form in React</h1>
        <Form>
            <Form.Group className='mt-3'>
                <Form.Label>First Name*</Form.Label>
                <Form.Control type='text' placeholder='enter FirstName'></Form.Control>
            </Form.Group>
            <Form.Group className='mt-3'>
                <Form.Label>Last Name*</Form.Label>
                <Form.Control type='text' placeholder='enter LastName'></Form.Control>
            </Form.Group>
            <Form.Group className='mt-3'>
                <Form.Label>Enter Email*</Form.Label>
                <Form.Control type='text' placeholder='Enter Email'></Form.Control>
            </Form.Group>
            <Form.Group className='mt-3'>
                <Form.Label>Contact*</Form.Label>
                <Form.Control type='text' placeholder='enter Mobile number'></Form.Control>
            </Form.Group>
            <Form.Group className='mt-3'>
                <Form.Label>Gender*</Form.Label>
                <div className='d-flex gap-10'>
                <Form.Check type='radio' label="Male"></Form.Check>
                <Form.Check type='radio' label="Female"></Form.Check> 
                <Form.Check type='radio' label="Other"></Form.Check> </div>
            </Form.Group>
            <Form.Group className='mt-3'>
                <Form.Label>Your best subject</Form.Label>
                <div className='d-flex gap-10'>
                <Form.Check type='checkbox' label="English"></Form.Check>
                <Form.Check type='checkbox' label="Maths"></Form.Check> 
                <Form.Check type='checkbox' label="physics"></Form.Check> </div>
            </Form.Group>
            <Form.Group>
                <Form.Label>Upload Resume*</Form.Label>
                <Form.Control type='file'></Form.Control>
            </Form.Group>
            <Form.Group>
                <Form.Label>Enter URL*</Form.Label>
                <Form.Control type='text' placeholder='Enter url'></Form.Control>
            </Form.Group>
            <Form.Group>
                <Form.Label>Select your Choice</Form.Label>
                <Form.Select ><option>Select your ans</option>
                <option>Html</option>
                <option>css</option></Form.Select>
            </Form.Group>
            <Form.Group>
                <Form.Label>About</Form.Label>
               <Form.Control as="textarea"></Form.Control>
            </Form.Group>
        <Form.Group>
                <Form.Label>Submit or Reset</Form.Label>
                <div className='d-flex text-success gap-5' style={{marginleft:"200px"}}>
                    <Button type='submit' className='bg-success w-25'>Submit</Button><br></br>
                    <Button className='bg-success w-25'>Reset</Button>
                </div>
                
            </Form.Group>
        
        
        </Form>
      </Container>
    </div>
  )
}
