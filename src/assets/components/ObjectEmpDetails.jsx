import React from 'react'

const ObjectEmpDetails = ({employeee}) => {
  return (
    <div>
        <div className="card bg-warning p-4">
            <h1>Name: {employeee.name}</h1>
            <h3>ID: {employeee.id}</h3>
            <h3>Designation: {employeee.designation}</h3>
            <h3>Salary: {employeee.salary}</h3>
        </div>
    </div>
  )
}

export default ObjectEmpDetails