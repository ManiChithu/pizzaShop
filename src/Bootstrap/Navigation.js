import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import{Container,Nav,Navbar}from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';
export default function Navigat() {
  return (
    <div>
      <Navbar bg='warning' expand="lg" variant='success' >
        <Container>
            <Navbar.Brand href="#Home">
                <i className="bi bi-twitter mx-4"></i>Baby page❤️
            </Navbar.Brand>
            <Navbar.Toggle aria controls="basic navbar-nav"/>
            <Navbar.Collapse id="basic navbar-nav">
                <Nav className="ms-auto">
                    <Nav.Link href='https://www.whatsapp.com' className='text-danger'>Home</Nav.Link>
                    <Nav.Link href='https://www.instagram.com' className='text-info'>About</Nav.Link>
                    <Nav.Link href='https://www.youtube.com' className=' text-success'>login</Nav.Link>
                    <Nav.Link href='https://www.facebook.com' className=' text-dark'>Contact</Nav.Link>
                     <Nav.Link href='https://www.twitter.com' className='text-white'>Service</Nav.Link>
                    
                </Nav>

            </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}
