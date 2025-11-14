import React from 'react'
import"bootstrap/dist/css/bootstrap.min.css";

export default function Table() {
    const data=[
    {id:"1",Name:"chithu",Age:"20",city:"Tenkasi"},
    {id:"2",Name:"jeya",Age:"22",city:"Alangulam"},
    {id:"3",Name:"malini",Age:"21",city:"Tirunelveli"},
    {id:"4",Name:"mubi",Age:"19",city:"chennai"},
    {id:"5",Name:"gayu",Age:"23",city:"Bangalore"},
    {id:"6",Name:"chithra",Age:"20",city:"Trichy"}
    ]
  return (
    <div className='container mt-4'>
        <div className='table'>
            <h1 className='text-secondary ms-100'>USER LIST</h1>
            <table className=' border-4 table table-bordered table-striped w-50'>
                <thead className="dark">
                    <tr className='border-4'>
                        <th>#</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>city</th>
                    </tr>
                </thead>
                <tbody className='border-4 '>
                    {data.map((user)=>(
                   <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.Name}</td>
                    <td>{user.Age}</td>
                    <td>{user.city}</td>

                   </tr>
                   ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

