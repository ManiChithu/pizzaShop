import React from 'react'
import { Accordion, Badge } from 'react-bootstrap'

export default function Order() {
  return (

    
    <div>
        <Accordion>
            <Accordion.Item>
                <Accordion.Header >1.Margherita< Badge style={{marginLeft:"940px"}}>3</Badge></Accordion.Header>
                <Accordion.Body>Cras justo odio</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item>
                <Accordion.Header>2.Cheese pizza <Badge style={{marginLeft:"945px"}}>1</Badge></Accordion.Header>
                <Accordion.Body>Cras justo odio</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item>
                <Accordion.Header>3.Fajita <Badge style={{marginLeft:"995px"}}>2</Badge></Accordion.Header>
                <Accordion.Body>Cras justo odio</Accordion.Body>
            </Accordion.Item>
        </Accordion>
      
    </div>
  )
}
