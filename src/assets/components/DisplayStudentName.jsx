import React from 'react'

const DisplayStudentName = ({name, showdetails}) => {
  return (
    <div>
        <div className="card">
            <h4>{name}</h4>
            <button className='btn btn-success' onClick={()=>showdetails(name)}>View Details</button>
        </div>
    </div>
  )
}

export default DisplayStudentName