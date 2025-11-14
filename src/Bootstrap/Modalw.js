import { Button, Modal } from 'react-bootstrap';
import { useState } from 'react';

export default function Menus() {
  const[show,setShow]=useState(false);
  const shows=()=>setShow(true);
  alert("proceeding to buy")
    const handle=()=>setShow(false);
    
  return (
    <div className='container'>
      <Button onClick={shows}>Order Now</Button>
      <Modal show={show}>
        <Modal.Header>
          <Modal.Title>
            Pizza Details
          </Modal.Title>
          </Modal.Header>
          <Modal.Body>This pizza is made with fresh ingrediends, and gooey Cheesy perfect crust ideal for lunch, dinner and a midnight crunch.</Modal.Body>
          <Modal.Footer>
            <Button onClick={handle}>close </Button>
             <Button onClick={handle}>Order now </Button>
          </Modal.Footer>
        

      </Modal>
      
    </div>
  )
}

