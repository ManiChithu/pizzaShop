
import React, { useState } from 'react'
import { Badge, Button, ListGroup, Offcanvas } from 'react-bootstrap';

export default function Offcanva() {
    const[show,setShow]=useState(false);
    const handleClose=()=>setShow(false);
    const handleShow=()=>setShow(true);

    const data=[{id:"1",Item:"Quilt",Qty:"2",Remove:"x"},
        {id:"2",Item:"shawl",Qty:"3",Remove:"x"},
        {id:"3",Item:"pillow",Qty:"8",Remove:"x"},
        {id:"4",Item:"Bedsheet",Qty:"5",Remove:"x"}
    ]
  return (
    <div className='container mt-5'>
        <h1>Offcanvas Header</h1>
        <Button onClick={handleShow}>click me</Button>
        <Offcanvas show={show}>
            <Offcanvas.Header>
                <div className='bg-primary w-100 h-150'>
                <Offcanvas.Title>Offcanvas Header</Offcanvas.Title>
                </div>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  <table className='table table-bordered table-striped'>
                    <thead>
                        <tr >
                            <th className='bg-secondary'>#</th>
                            <th className='bg-secondary'>Item</th>
                            <th className='bg-secondary'>Qty</th>
                            <th className='bg-secondary'>Remove</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((user)=>(
                       <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.Item}</td>
                        <td>{user.Qty}</td>
                        <td>{user.Remove}</td>
                       </tr>
                        ))}
                        <tr></tr>
                    </tbody>
                  </table>
                <Button onClick={handleClose} className='w-50'>check out</Button><br></br>
                  <ListGroup>
                    <ListGroup.Item>Cras justo odio</ListGroup.Item>
                    <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
                    <ListGroup.Item>Morbi leo risus</ListGroup.Item>
                    <ListGroup.Item>porta ac consectetur</ListGroup.Item>
                    <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
                  </ListGroup><br></br>
                  <p>Subscribe to our newsletter</p>
                  <ListGroup>
                    <ListGroup.Item><Badge pill>@</Badge>Email</ListGroup.Item><br></br>
                    <Button className='w-50 bg-white text-dark' style={{marginLeft:"180px"}}>Subscribe</Button>
                  </ListGroup>
                </Offcanvas.Body>
                
            
        </Offcanvas>
    
      
    </div>
  )
}
