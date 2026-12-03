import React from 'react'

const ArrayListProps = ({technologies}) => {
  return (
    <div>
        <ul className="list-group p-4">
            <h1>Tech List</h1>
            {technologies.map((tech, index) => 
            <li key={index}>
                {tech}
            </li>
            )}
        </ul>
    </div>
  )
}

export default ArrayListProps