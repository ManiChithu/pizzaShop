
import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import pizza1 from './image/pizza1.jpg';
import pizza2 from './image/pizza2.jpeg';
import pizza3 from './image/pizza3.jpeg';
import pi from './image/pizza1.jpg'

export default function Menu() {
  const [show, setShow] = useState(false);
  const openModal = () => setShow(true);
  const closeMod=()=>setShow(false)
  const closeModal = () => {
    setShow(false)
    alert('proceeding to buy')
  };

  const Card = [
    { title: "Delicious pizza", text: "Cheesy, hot, and fresh—grab your slice", image: pizza1 },
    { title: "Delicious pizza", text: "Cheesy, hot, and fresh—grab your slice", image: pizza2 },
    { title: "Delicious pizza", text: "Cheesy, hot, and fresh—grab your slice", image: pizza3 }
  ];

  return (
    <>
      <div>
        <h1 className='text-primary text-center'>Treat yourself with our everyday Menu</h1>
        <div className='container text-center'>
          <div
           className='row border border'>
            {Card.map((item, index) => (
              <div className='col col-lg-4 ' key={index}>
                <div className='card-body border border-4'>
                  <img src={item.image} width={200} height={200} alt="Pizza"/>
                  <h3 className='text-center'>{item.title}</h3>
                  <h5 className='text-center'>{item.text}</h5>
                  <p className='d-flex'>now!</p>
                  <div>
                    <button onClick={openModal} className='btn w-50 h-100 bg-primary'>Order now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='container'>
        <Modal show={show} onHide={closeModal}>
          <Modal.Header closeButton>
            <Modal.Title>Pizza Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <img src={pi} height={200} width={200} style={{marginLeft:"130px"}}></img><br></br>
            This pizza is made with fresh ingredients, gooey cheese, and a perfect crust—ideal for lunch, dinner, or a midnight snack.
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={closeMod}>Close</Button>
            <Button variant="primary" onClick={closeModal}>Order Now</Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}