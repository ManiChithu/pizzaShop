import React from 'react'
import { Carousel } from 'react-bootstrap';
import i from './image/pizza1.jpg';
import im from './image/pizza2.jpeg';
import img from './image/pizza3.jpeg';
export default function Carouselsw() {
  return (
    <div className='container'>
        <Carousel interval={2500} pause="false" className='border-4 mt-3'>
            <Carousel.Item >
                <img src={i} className='d-block w-100  custom-img' alt='pizza' style={{height:'450px',border:'3px solid black',borderRadius:'4px'}}></img>
                <Carousel.Caption><h1>Margherita</h1></Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item >
                <img src={im} className='d-block w-100 h-50 custom-img' alt='pizza' style={{height:'2px',border:'3px solid black',borderRadius:'4px'}}></img>
                <Carousel.Caption><h1>Cheese pizza</h1></Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item >
                <img src={img} className='d-block w-100 h-50 custom-img' alt='pizza' style={{height:'5x',border:'3px solid black',borderRadius:'4px'}}></img>
                <Carousel.Caption><h1>Cheese pizza</h1></Carousel.Caption>
            </Carousel.Item>


        </Carousel>
      
    </div>
  )
}
