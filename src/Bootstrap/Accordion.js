import React from 'react';
import { Accordion } from 'react-bootstrap';

export default function Accordians() {
  return (
    <div className='Container'>
        <Accordion>
            <Accordion.Item>
                <Accordion.Header>
                    what is HTML?
                </Accordion.Header>
                <Accordion.Body>HTML defined hypertex markup language.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item>
                <Accordion.Header>
                    what is CSS?
                </Accordion.Header>
                <Accordion.Body>CSS defined Cascading stylesheet.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item>
                <Accordion.Header>
                    what is Javascript?
                </Accordion.Header>
                <Accordion.Body>Javascript defined a scripting language.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item>
                <Accordion.Header>
                    what is react?
                </Accordion.Header>
                <Accordion.Body>React defined single page application.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item>
                <Accordion.Header>
                    what is Bootstrap?
                </Accordion.Header>
                <Accordion.Body>Bootstrap defined css Framework.</Accordion.Body>
            </Accordion.Item>
        </Accordion>
      
    </div>
  )
}
