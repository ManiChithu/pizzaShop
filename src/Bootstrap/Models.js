import React, { use, useState } from 'react'
import { Button, Modal } from 'react-bootstrap'

export default function Modelss() {
    const[show,setShow]=useState(false);

    const handleClose=()=>setShow(false);
    const handle=()=>setShow(true);
  return (
    <div className='container mt-5'>
        <h1>Model Heading</h1>
        <Button onClick={handle}>Models</Button>
      <Modal show={show}>
        <Modal.Header>
            <Modal.Title>
            Model Heading
            </Modal.Title>
            <Modal.Body>Woohoo, you're reading this text in a  model!</Modal.Body>
            <Modal.Footer>
                <Button variant='secondary' onClick={handleClose}>close</Button>
                <Button variant='primary' onClick={handleClose}>save changes</Button>
            </Modal.Footer>
        </Modal.Header>
      </Modal>
    </div>
  )
}
