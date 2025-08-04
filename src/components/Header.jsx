import React from 'react'
import Navbar from './Navbar'
import headImg from '../assets/headImg.jpg'

const Header = () => { 
  return (
    <div id='Home' className='min-h-screen mb-4 bg-cover bg-center flex items-center justify-center w-full overflow-hidden' style={{ backgroundImage: `url(${headImg})` }}>
      <Navbar />
      <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white '>
        <h1 className='text-5xl md:text-[78px] sm:text-6xl inline-block max-w-3xl font-bold pt-20'>Explore homes that fit your dreams</h1>
        <div className='space-x-6 mt-16'>
          <button className='border border-amber-50 px-8 py-2.5 rounded-[4px] hover:bg-gray-500'>Projects</button>
          <button className='px-8 py-2.5 bg-blue-500 hover:bg-blue-600 rounded-[4px]'>Contact Us</button>
        </div>
      </div>
    </div>
  )
}

export default Header
