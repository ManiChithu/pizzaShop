import React, { useState } from 'react'
import img from './image/pizza1.jpg';
import {  Button, Modal} from 'react-bootstrap';
import pi from './image/pizza1.jpg'

export default function Pickoftheweek() {
    const[show,setShow]=useState(false);
        const closeModal=()=>{setShow(false)
          alert("proceeding by checkout");}
        const handleShow=()=>setShow(true);

        const closeMod=()=>setShow(false)
        
  
    
  return (
<>
        <h1 className='text-center text-primary'>Pick of the week</h1><br></br>
        <div className='d-flex' >
        <div className='A'>
      <img src={img} width={200} height={200} style={{marginLeft:"100px"}}/>
      </div>
      <div className='B' style={{marginLeft:"350px"}}>
        <h2>Double cheese Fajita</h2>
        <p>lorem ipsum dolor sit amet consectur. lorem ipsum dolor sit amet consector.</p>
        
      </div>
    </div>
    <div  style={{marginLeft:"700px"}}>
      <Button onClick={handleShow} style={{marginBottom:"700px"}}>Buy now</Button>

      <Modal show={show} onHide={closeModal} style={{marginLeft:"300px", marginTop:"180px"}} >
          
            
          <Modal.Body>
            <img src={pi} height={200} width={200} style={{marginLeft:"130px"}}></img><br></br>
            
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={closeMod}>Close</Button>
            <Button variant="primary" onClick={closeModal}>Order Now</Button>
          </Modal.Footer>
        </Modal>
    </div>
    </>
  )
}
