
import React from 'react'
import { Carousel } from 'react-bootstrap';
import './Carouselss.css';

export default function Carouselss() {
   return (
     <div className='container mt-4'>
         <Carousel interval={2500} pause="false" className='border-4'>
             <Carousel.Item className='border-4 text-danger'>
                 <img src='baby.jpg' className='d-block w-75 h-75 custom-img' alt='baby' />
                 <Carousel.Caption>
                    <h1 className='text-danger text-center'> I am Kutty Baby</h1>
                    <button className='btn w-25 h-50 bg-warning'> smile</button>
        <button className='btn w-25 h-100 bg-secondary'>cry</button>
                    <p> I have a work to eat, sleep, cry, play and calm ,obediant to mom and dad. </p>
                 </Carousel.Caption>
             </Carousel.Item>
             <Carousel.Item>
                 <img src='baby1.jpg'className='d-block w-75 h-75  custom-img'alt='baby' />
                 <Carousel.Caption>
                    <h1 className='text-danger text-center'> I am Kutty Baby</h1>
                   <button className='btn w-25 h-50 bg-warning'> smile</button>
        <button className='btn w-25 h-100 bg-secondary'>cry</button>
                    <p className='text-info'> I have a work to eat, sleep, cry, play and calm ,obediant to mom and dad. </p>
                 </Carousel.Caption>
             </Carousel.Item>
             <Carousel.Item>
                 <img src='baby2.jpg'className='d-block w-75 h-75 custom-img' alt='baby'/>
                 <Carousel.Caption>
                    <h1 className='text-danger text-center'> I am Kutty Baby</h1>
                    <button className='btn w-25 h-50 bg-warning'> smile</button>
        <button className='btn w-25 h-100 bg-secondary'>cry</button>
        
                    <p className='text-info'> I have a work to eat, sleep, cry, play and calm ,obediant to mom and dad. </p>
                 </Carousel.Caption>
             </Carousel.Item>
             <Carousel.Item>
                 <img src='baby3.jpg'className='d-block w-75 h-75 custom-img' alt='baby'/>
                 <Carousel.Caption>
                    <h1 className='text-danger text-center'> I am Kutty Baby</h1>
                    <button className='btn w-25 h-50 bg-warning'> smile</button>
        <button className='btn w-25 h-100 bg-secondary'>cry</button>
                    <p className='text-info'> I have a work to eat, sleep, cry, play and calm ,obediant to mom and dad. </p>
                 </Carousel.Caption>
             </Carousel.Item>
             <Carousel.Item>
                 <img src='baby4.jpg'className='d-block w-75 h-75 custom-img' alt='baby'/>
                 <Carousel.Caption>
                    <h1 className='text-danger text-center'> I am Kutty Baby</h1>
                    <button className='btn w-25 h-50 bg-warning'> smile</button>
        <button className='btn w-25 h-100 bg-secondary'>cry</button>
                    <p className='text-info'> I have a work to eat, sleep, cry, play and calm ,obediant to mom and dad. </p>
                 </Carousel.Caption>
             </Carousel.Item>
             <Carousel.Item>
                 <img src='baby5.jpg'className='d-block w-75 h-75 custom-img' alt='baby'/>
                 <Carousel.Caption>
                    <h1 className='text-danger text-center'> I am Kutty Baby</h1>
                    <button className='btn w-25 h-50 bg-warning'> smile</button>
        <button className='btn w-25 h-100 bg-secondary'>cry</button>
                    <p className='text-info'> I have a work to eat, sleep, cry, play and calm ,obediant to mom and dad. </p>
                 </Carousel.Caption>
             </Carousel.Item>
         </Carousel>
      
    </div>
)
}
