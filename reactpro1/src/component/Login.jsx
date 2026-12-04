import React, { useState } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import axios from 'axios'
import {useAuth} from '../context-api/AuthContext.jsx'

const Login = () => {
 
  const [email,setEmail]=useState("")
  const [password,setpassword]=useState("")
  const {login}=useAuth()

const navigate=useNavigate()



  const handleLogin=async()=>{
    try {
      const res=await axios.post("https://backend-deployed-iacv.onrender.com/api/user/login",{
       
        email,
        password
      })
      console.log(res.data);
      login(res.data.token)
      alert(res.data.message)
      navigate("/")
    } catch (err) {
     
      alert(err.response?.data?.error||"Login Faild")
    }
  }
  return (
    <div className='flex items-center bg-slate-100 justify-center h-screen'>

    <div className='bg-white w-80 p-6 rounded-al shadow-lg'>

      <h2 className='text-2xl font-bold text-center mb-5'>Login</h2>

      <input type="email" placeholder='Email' 
      value={email}
      onChange={(e)=>setEmail(e.target.value)}
      className='w-full border p-2 rounded mb-4' />


      <input type="password" placeholder="password"
      value={password}
      onChange={(e)=>setpassword(e.target.value)}
      className='w-full border p-2 rounded mb-4' />

      
      <button 
      onClick={handleLogin}
      className='bg-blue-600 text-white rounded-md px-4 w-full py-2 hover:bg-blue-900 transition duration-300'>Login</button>
      <p className='mt-3 text-center'>New Account? {" "} <Link className='text-blue-600 hover:underline' to="/signup">Signup</Link></p>
    </div>
    </div>
  )
}

export default Login
