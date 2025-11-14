import React, { useState } from 'react'
import { Container, Navbar, Nav, Badge, Offcanvas, ListGroup, Button } from 'react-bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link } from 'react-router-dom';

export default function Navbarw() {

  const [head, setHead] = useState(false);
  const clickMe = () => setHead(true);
  const handleClose = () => {
    setHead(false)
    alert("proceeding by checkout");
  }


  return (
    < div >
      <Navbar expand="lg" bg='warning'>
        <Container>
          <Navbar.Brand>
            <h2>🍕 pizza</h2>
          </Navbar.Brand>
          <Navbar.Toggle aria controls="basic navbar-nav" />
          <Navbar.Collapse id="basic navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="./">Banner</Nav.Link>
              <Nav.Link as={Link} to="./Menu" >Menu</Nav.Link>
              <Nav.Link as={Link} to="./order">Order</Nav.Link>
              <Nav.Link as={Link} to="./Commands">Commants</Nav.Link>
              <Nav.Link as={Link} to="./Pickoftheweek">Pickoftheweek</Nav.Link>
              <Navbar.Brand><i className='bi bi-truck' onClick={clickMe}></i> <Badge className='bg-danger'>3</Badge></Navbar.Brand>
            </Nav>
          </Navbar.Collapse>

          <Offcanvas show={head} placement='end' >

            <Offcanvas.Header>
              Cart
            </Offcanvas.Header>
            <Offcanvas.Body>
              <ListGroup>
                <ListGroup.Item><h5>1.Margherita<Badge pill style={{ marginLeft: "290px" }}>3</Badge></h5>
                  <p>Cras justo odio</p></ListGroup.Item>
                <ListGroup.Item><h5>2.Cheese pizza<Badge pill style={{ marginLeft: "300px" }}>1</Badge></h5>
                  <p>Cras justo odio</p></ListGroup.Item>
                <ListGroup.Item><h5> Fajita<Badge pill style={{ marginLeft: "250px" }}>2</Badge></h5>
                  <p>Cras justo odio</p></ListGroup.Item><br></br>
                <Button onClick={handleClose} style={{ marginLeft: "120px", width: "100px" }}>check out</Button>
              </ListGroup>
            </Offcanvas.Body>
          </Offcanvas>



        </Container>
      </Navbar>
    </div >
  )
}
