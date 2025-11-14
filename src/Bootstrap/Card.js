import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import pic1 from './image/baby.jpg';
import pic2 from './image/baby2.jpg';
import pic3 from './image/baby3.jpg';
import pic4 from './image/baby4.jpg';
import pic5 from './image/baby5.jpg';
import pic6 from './image/baby1.jpg';
import './Cards.css';

export default function Card() {
    const Cards=[
        {title:"chellam",Text:"I am chellam",image:pic1},
        {title:"chellam",Text:"I am chellam",image:pic2},
        {title:"chellam",Text:"I am chellam",image:pic3},
        {title:"chellam",Text:"I am chellam",image:pic4},
        {title:"chellam",Text:"I am chellam",image:pic5},
        {title:"chellam",Text:"I am chellam",image:pic6},
    ]
  return (
    <>
    <div className='container  bg-info text-center'>
      <h1 className='tittle text-danger'>Babeesss</h1>
    <div className='row border border-4'>
        {Cards.map((user,index)=>(
        <div className='col col-lg-4 mt-5 ' key={index}>
        <div className='card-body border border-4'>
         <h1 className='card text-center text-white bg-danger'>{user.title}</h1>  
        <h4 className='card text-center  text-warning'>{user.Text}</h4> 
        <img src={user.image} width={200} height={200} className='text-center'/> 
        <div className='bb'>
        <button className='btn w-50 h-100 bg-warning'> smile</button>
        <button className='btn w-50 h-100 bg-secondary'>cry</button></div> 
        </div>
        </div>
        ))}
</div>
</div>
</>
 )}
