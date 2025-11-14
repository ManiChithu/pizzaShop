import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";

export default function first() {
  return (
    <div>
      <table className='table-bordered border-danger m-5'>
        <tbody>
            <tr className='bg-light'>
                <th className='p-3'>Name</th>
                <th className='p-3'>Age</th>
                <th className='p-3'>Occupation</th> 
                <th className='p-3'>city</th>
            </tr>
            <tr className='bg-warning'>
              <td className='p-3'>Jeya</td>
              <td className='p-3'>20</td>
              <td className='p-3'>frontend</td>
              <td className='p-3'>Tenkasi</td>
            </tr>
            <tr className='bg-secondary'>
              <td className='p-3'>Chithra</td>
              <td className='p-3'>23</td>
              <td className='p-3'>Backend</td>
              <td className='p-3'>Alangulam</td>
            </tr>
            <tr className='bg-success'>
              <td className='p-3'>Priya</td>
              <td className='p-3'>25</td>
              <td className='p-3'>Designer</td>
              <td className='p-3'>Kovai</td>
            </tr>
            <tr className='bg-danger'>
              <td className='p-3'>selvi</td>
              <td className='p-3'>28</td>
              <td className='p-3'>Engineer</td>
              <td className='p-3'>Chennai</td>
            </tr>
            <tr className='bg-info' >
              <td className='p-3'>Anu</td>
              <td className='p-3'>25</td>
              <td className='p-3'>Developer</td>
              <td className='p-3'>Bangalore</td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}
