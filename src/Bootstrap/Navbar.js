
import "bootstrap/dist/css/bootstrap.min.css";
import React from 'react'
import{Container,Navbar,Nav} from "react-bootstrap";


export default function Navigation() {
  return (
    <div>
      <Navbar>
        <Container>
            <Navbar.Brand href="#Home">
                <i className="bi bi-twitter"></i>Baby page
            </Navbar.Brand>
            <Navbar.Toggle aria controls="basic navbar-nav"/>
            <Navbar.Collapse id="basic navbar-nav">
                <Nav className="ms-auto">
                    <Nav.Link>Home</Nav.Link>
                    <Nav.Link>About</Nav.Link>
                    <Nav.Link>login</Nav.Link>
                    <Nav.Link>Contact</Nav.Link>
                    <Nav.Link>Service</Nav.Link>
                </Nav>

            </Navbar.Collapse>
                 
            
        </Container>
      </Navbar>
    </div>
  )
}
