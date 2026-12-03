import React, { useRef, useState } from 'react'

const Farm = () => {
    const [name,setName]=useState("")
    const inputref=useRef()
    console.log("component re-rendering")
    const handlesubmit=(e)=>{
       e.preventDefault()
       setName(inputref.current.value);
    }
  return (
    <form onSubmit={handlesubmit}>
        <input type="text" placeholder='enter name here' ref={inputref} />
        <button type='submit'>submit</button>
        <h2>{name}</h2>
    </form>
  )
}

export default Farm
