import React from 'react';
import { Accordion } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Accordians() {
  return (
    <div className='container mt-4 border'>
        <Accordion>
            <h1 className='text-center text-info'>Questions?</h1>
            <Accordion.Item eventKey='a'>
                <Accordion.Header  > <i class="bi bi-filetype-html"></i>
                    what is HTML?
                </Accordion.Header>
                <Accordion.Body>HTML defined hypertex markup language.</Accordion.Body>
            </Accordion.Item><br></br>
            <Accordion.Item eventKey='b'>
                <Accordion.Header> <i class="bi bi-css"></i>
                    what is CSS?
                </Accordion.Header>
                <Accordion.Body>CSS defined Cascading stylesheet.</Accordion.Body>
            </Accordion.Item><br></br>
            <Accordion.Item eventKey='c'>
                <Accordion.Header> <i class="bi bi-javascript"></i>
                    what is Javascript?
                </Accordion.Header>
                <Accordion.Body>Javascript defined a scripting language.</Accordion.Body>
            </Accordion.Item><br></br>
            <Accordion.Item eventKey='d'>
                <Accordion.Header> <i class="bi bi-filetype-jsx"></i>
                    what is react?
                </Accordion.Header>
                <Accordion.Body>React defined single page application.</Accordion.Body>
            </Accordion.Item><br></br>
            <Accordion.Item eventKey='e'>
                <Accordion.Header> <i class="bi bi-bootstrap-fill"></i>
                   what is Bootstrap?
                </Accordion.Header>
                <Accordion.Body>Bootstrap defined css Framework.</Accordion.Body>
            </Accordion.Item>
        </Accordion>
      
    </div>
  )
}
