import React from 'react'

const props = (prop) => {
    console.log(prop)
  return (
    <div>
        <div className="parent">
      <div className="child">
        <img src={prop.src} alt="img" />
       </div>
      <h3>{prop.user} </h3>
      <p>{prop.add}</p>
      <button>view profile</button>
      <div className='id'>Student</div>
    </div>
    
      
    </div>
  )
}

export default props
