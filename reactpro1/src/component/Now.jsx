import React, { useRef } from 'react'

const Now = () => {
    const headingRef=useRef(null)

    const changeText=()=>{
        headingRef.current.textContent="hello react"
    }
  return (
    <div>
      <h2 ref={headingRef}>Now</h2>
      <button onClick={changeText}>change button</button>
    </div>
  )
}

export default Now
