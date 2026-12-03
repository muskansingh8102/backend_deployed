import React from 'react'

const Hero = () => {
  return (
   <section className='py-16 bg-gray-100'>
    <div className='text-center'>
        <h1 className='font-bold text-4xl mx-auto '>Welcome to <span className='text-blue-500'>BlogVerse</span>   </h1>
        <br></br>
        <p className='text-gray-700 mb-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae laboriosam facilis veniam id!</p>                                                                                                                                                                                                                                                                                                                       
        <button className='bg-blue-600 hover:bg-blue-950 text-white px-4 py-2 rounded-md transition'>Explore Blogs</button>
    </div>
   </section>
  )
}

export default Hero
