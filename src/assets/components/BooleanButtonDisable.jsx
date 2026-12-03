import React from 'react'

const BooleanButtonDisable = ({isDisable}) => {
  return (
    <div>
        <button className='btn btn-warning' disabled={isDisable}>Submit</button>
    </div>
  )
}

export default BooleanButtonDisable