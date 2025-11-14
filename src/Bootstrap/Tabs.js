import React from 'react'
import { Tab, Tabs } from 'react-bootstrap'

export default function Tabss() {
  return (
    <>
    <div className='container m-5'>
      <Tabs defaultActiveKey={"label1"}>
        <Tab title=" 💣Label1" eventKey="label">
            <p>Lorem ipsum dolor sit amet, consectetur adipising elit. Niil odit magnam minima. soluta doloribus reiciendis molestiae placeat unde eos molestias
            Quisquam aperiam, pariatur. Tempora placeat ratione porro voluptate odit minima.</p></Tab>
        <Tab title=" 💣Label 2" eventKey="labe"></Tab>

        <Tab title=" 💣Label 3" eventKey="lab"></Tab>
        
      </Tabs>
 </div>
 <div className='container m-5'>
    <Tabs defaultActiveKey="m">
        <Tab title="Tab#1" eventKey="a">
            <h1>Content#1</h1>
        </Tab>
        <Tab title="Tab#2" eventKey="b">
            <h1>Content#2</h1>
        </Tab>
        <Tab title="Tab#3" eventKey="c">
            <h1>Content#3</h1>
        </Tab>
    </Tabs>
 </div>
</>
  )
}
