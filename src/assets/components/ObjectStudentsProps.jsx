import React from 'react'

const ObjectStudentsProps = ({student}) => {
  return (
    <div>
        <div className="card p-4 bg-danger-subtle">
            <h3>Name: {student.name}</h3>
            <h3>Roll NO: {student.rollNo}</h3>
            <h3>City: {student.city}</h3>
            <h3>Course: {student.course}</h3>
        </div>
    </div>
  )
}

export default ObjectStudentsProps