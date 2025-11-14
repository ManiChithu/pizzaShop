import React, { useState } from 'react'
import { Button, Modal,Form } from 'react-bootstrap'

export default function Models2() {
    const[click,setClick]=useState(false);
    const handle=()=>setClick(false);
    const show=()=>setClick(true)
  return (
    <div className='container mt-4'>
         <Button onClick={show}>click</Button>
        <Modal show={click}>
            <Modal.Header>
                <Modal.Title>
                    User Registration
                </Modal.Title>
                  </Modal.Header>
                <Modal.Body>
                    <h1>User Details</h1>
                    <Form>
                        <Form.Group>
                        <Form.Label>
                            User Name
                        </Form.Label>
                        <Form.Control type="text"></Form.Control>
                        <Form.Label>
                            Full Name
                        </Form.Label>
                        <Form.Control type="text"></Form.Control>
                        <Form.Label>Birthday</Form.Label>
                        <Form.Control type="date"></Form.Control>
                    
                        </Form.Group>
                        <Modal.Footer><Button onClick={handle}>Next</Button></Modal.Footer>
                    </Form>
                </Modal.Body>
          

        </Modal>
      
    </div>
  )
}
