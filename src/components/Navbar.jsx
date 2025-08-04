import React, { useEffect, useState } from 'react'
import logo from '../assets/logo.svg'
import menu_icon from '../assets/menu_icon.svg'
import cross_icon from '../assets/cross_icon.svg'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };


  const closeMenu = () => {
    setIsMenuOpen(false);
  };

// Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) { 
      document.body.style.overflow = 'hidden'
     } else { 
      document.body.style.overflow = 'auto' 
     }  
     return () => {
      document.body.style.overflow = 'auto';
     };
    },[isMenuOpen]);
  return (
   <nav className='absolute top-0 left-0  w-full z-10'>
    <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
      <img src={logo} alt="Logo" className="logo" />
      <ul className='hidden md:flex gap-7  text-white'>
        <a href="#Home" className='cursor-pointer hover:text-gray-400'>Home</a>
        <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a>
        <a href="#Projects" className='cursor-pointer hover:text-gray-400'>Projects</a>
        <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
      </ul>
      <button className='hidden md:block bg-white px-8 py-2 rounded-full cursor-pointer hover:bg-gray-400'>Sign up</button>
      <img onClick={toggleMenu} src={menu_icon} alt="" className='md:hidden w-7 cursor-pointer' />
    </div>
    {/* -----------Mobile-menu------------- */}
    
    <div className={`md:hidden ${isMenuOpen ? 'fixed w-full' : 'h-0 w-0' }  right-0 top-0 bottom-0 overflow-hidden bg-white transition-all duration-300`}>
       <div className='flex justify-end p-6 pr-9 cursor-pointer' >
        <img onClick={closeMenu} src={cross_icon} alt="" className='w-6' />
      </div>
      <ul className='flex flex-col items-center  mt-10  px-5 text-lg font-medium'>
       <a onClick={closeMenu} href="#Home" className='px-4 py-2 cursor-pointer hover:text-gray-500'>Home</a>
       <a onClick={closeMenu} href="#About" className='px-4 py-2 cursor-pointer hover:text-gray-500'>About</a>
       <a onClick={closeMenu} href="#Projects" className='px-4 py-2 cursor-pointer hover:text-gray-500'>Projects</a>
       <a onClick={closeMenu} href="#Testimonials" className='px-4 py-2 cursor-pointer hover:text-gray-500'>Testimonials</a>
      </ul>
    </div>
   </nav>
  )
}

export default Navbar
