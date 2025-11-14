import React, { useState } from 'react'
import { Button, Form } from 'react-bootstrap'

export default function Commands() {
  const[word, setWord]=useState("");
  const Hello=()=>{

    setWord("Thank you 🎉 your command has been submitted" )
  }
  
  return (
    <div className='container mt-5'>
        <h1 className='text-center text-primary'>Commands</h1>
        <Form className="w-75 me-5">
            <Form.Group>
              <Form.Control  value={word}  style={{backgroundColor:"darkgreen", color:'white', fontWeight:"bold"}}></Form.Control><br></br>
                <Form.Control type='email' placeholder='Email address'></Form.Control><br></br>
                <Form.Control type='Name' placeholder='Name'></Form.Control><br></br>
                <Form.Control as= 'textarea' placeholder='commands'></Form.Control><br></br>
                
            </Form.Group>
        </Form>
        <Button type='submit'style={{marginLeft:"350px"}} onClick={Hello}> submit</Button>
    </div>
  )
}
