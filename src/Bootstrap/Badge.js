import React from 'react'
import { Badge, Button } from 'react-bootstrap'

export default function Badges() {
  return (
    <>
    <div className='border w-50 text-center m-5 bg-ingo'>
      <h1>Badges example</h1>
      <h3> products page <Badge>new</Badge></h3>
    </div>
    <div className='border w-50 text-center m-5 p-4'> 
      <h1>Badge as a part of a  Button</h1>
      <Button className='bg-info'>inbox<Badge pill text='dark bg-white'>6</Badge></Button>

      <Button className='bg-danger'>Alert<Badge pill text='dark bg-white'>2</Badge></Button>
    </div>
  </>
  )
}
