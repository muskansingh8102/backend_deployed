import React, { useState } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import axios from "axios"

const Signup = () => {
  const [username,setUser]=useState("")
  const [email,setEmail]=useState("")
  const [password,setpassword]=useState("")

const navigate=useNavigate()



  const handleSignup=async()=>{
    try {
      const res=await axios.post("https://backend-deployed-iacv.onrender.com/api/user/signup",{
        username,
        email,
        password
      })
      alert(res.data.message)
      navigate("/")
    } catch (error) {
      alert(error.response.data.error)
    }
  }
   return (
    <div className='flex items-center bg-slate-100 justify-center h-screen'>

    <div className='bg-white w-80 p-6 rounded-al shadow-lg'>

      <h2 className='text-2xl font-bold text-center mb-5'>Signup</h2>

      <input type="text" placeholder='UserName' value={username}
      onChange={(e)=>setUser(e.target.value)}
      className='w-full border p-2 rounded mb-4' />

       <input type="email" placeholder='Email' value={email} 
       onChange={(e)=>setEmail(e.target.value)}
       className='w-full border p-2 rounded mb-4' />

      <input type="password" placeholder="password" value={password} 
      onChange={(e)=>setpassword(e.target.value)}
      className='w-full border p-2 rounded mb-4' />

      <button
      onClick={handleSignup}
       className='bg-blue-600 text-white rounded-md px-4 w-full py-2 hover:bg-blue-900 transition duration-300'>SignUp</button>


      <p className='mt-3 text-center'>Already Account? {" "} <Link className='text-blue-600 hover:underline' to="/login">Login</Link></p>
    </div>
    </div>
  )
}

export default Signup
