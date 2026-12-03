import React, { useState,useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

// function Freecourse({Course}){
    
//     return(
//         <>
//        <h2>free course</h2>
//        {
//         Course.map((Course)=>(
//             <div key={Course.id}>
//                 <p>{Course.id}</p>
//                 <h3>{Course.title}</h3>
//                 <h2>{Course.name}</h2>
//             </div>
//         ))
//        }
//         </> 
//     )
     
// }

// function Paidcourse({Course}){
    
//     return(   
//     <>
//     <h2>paid course</h2>
//        {
//          Course.map((Course)=>(
//             <div key={Course.id}>
//                 <p>{Course.id}</p>
//                 <h3>{Course.title}</h3>
//                 <h2>{Course.name}</h2>
//             </div>
//          ))
//        }
//         </> )
     
//     }

function Freecourse({course}){
return(
  <div className='mt-10'>
    <h2 className='text-3xl font-bold to-green-600 mb-6'>Free Course</h2>

     <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
    {course.map((c)=>(
      <div className='bg-white shadow-lg rounded-xl p-5 border hover:shadow-xl' key={c.id}>
        <span className='bg-blue-100 text-green-600 px-3 py-1 rounded-full'>FREE</span>
        <h3 className='text-lg font-semibold mt-4'>{c.title}</h3>
        <p className='text-gray-600 mt-2'>₹499</p>
        <button className='mt-5 bg-green-500 text-white px-4 py-2 rounded-lg'>Buy Now</button>

      </div>
    ))}
   </div>
  </div>
)
}

function Paidcourse({course}){
return(
  <div>
    <h2 className='text-3xl font-bold to-blue-600 mb-6'>Paid Course</h2>

     <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
    {course.map((c)=>(
      <div className='bg-white shadow-lg rounded-xl p-5 border hover:shadow-xl' key={c.id}>
        <span className='bg-blue-100 text-blue-600 px-3 py-1 rounded-full'>PREMIUM</span>
        <h3 className='text-lg font-semibold mt-4'>{c.title}</h3>
        <p className='text-gray-600 mt-2'>₹499</p>
        <button className='mt-5 bg-blue-500 text-white px-4 py-2 rounded-lg'>Buy Now</button>

      </div>
    ))}
   </div>
  </div>
)
}




const Courses = () => {
    // const freecourse=[
    //     {
    //         id:1,
    //         title:"html",
    //         name:"riya"
    //     },
        
    //     {
    //         id:2,
    //         title:"css ",
    //         name:"riya raj"
    //     },
        
    // ]

    // const paidcourse=[
    //     {
    //         id:1,
    //         title:"javascript",
    //         name:"riya1"
    //     },
        
    //     {
    //         id:2,
    //         title:"react",
    //         name:"riya raj1"
    //     },
        
    // ]




    // const [freecourse]=useState("HTML CSS JS")
    // const [paidcourse]=useState("react js node js")

    const [course,setCourse]=useState([])
    useEffect(()=>{
     const getPost=async()=>{
        try {
          const response=await fetch("https://jsonplaceholder.typicode.com/todos")
          const data=await response.json()
          setCourse(data.slice(0,20))
        } catch (error) {
          console.log("Error: ",error)
          
        }
      }
      getPost()
    },[])

    const freeCourse=course.filter((course)=>!course.completed)
    const paidCourse=course.filter((course)=>course.completed)
  return (
    

<>
<Navbar/>
<div className='max-w-7xl mx-auto px-6 py-10'>
  <Paidcourse course={paidCourse}/>

<Freecourse course={freeCourse}/>
</div>
<Footer/>

</>



    // <div>
    //     <Paidcourse Course={paidcourse}/>
    //     <div>Course!</div>
    //     <Freecourse Course={freecourse}/>

      
    // </div>
  )
}

export default Courses
