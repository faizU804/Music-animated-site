import React from 'react'

function Footer() {
  return (
    <div className=' bg-black text-gray-700 p-12'>
      <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 px-4 sm:px-6 lg:px-8'>
        <div className=' flex items-center flex-col'>
            <h2 className='text-white text-center text-lg font-semibold mb-4'>About Us</h2>
            <p className='mb-4 font-light text-white text-center'>Music school is a premier 
                institution dedacation to teaching art and science of music. 
                We nature talent from grow up and then develop the skills 
                that persons desired 
                fostering a vibrant community of Music
            </p>
        </div>
        <div>
         <h2 className='text-white text-lg font-semibold mb-4'>Quick Links</h2>
            <ul>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                        Home
                    </a>
                </li>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                        About
                    </a>
                </li>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                        Courses
                    </a>
                </li>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                        Contact
                    </a>
                </li>
            </ul>
        </div>
        <div className=''>
             <h2 className='text-white text-lg font-semibold mb-4'>Follow us</h2>
            <ul>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                        Facebook
                    </a>
                </li>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                        Instagram
                    </a>
                </li>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                        Youtube
                    </a>
                </li>
                </ul>
        </div>
        <div className=''>
                 <h2 className='text-white text-lg font-semibold mb-4'>Contact us</h2>
            <ul>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                        Islamabad, pakistan ,4235001
                    </a>
                </li>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                       Baheria Town phase 7
                    </a>
                </li>
                <li>
                    <a href="#" className='hover:text-white transition-colors duration-500 ease-in-out'>
                         musicart@gmail.com
                    </a>
                </li>
                </ul>
        </div>

      </div>
      <p className='text-center pt-2 text-sm hover:text-white transition-colors duration-500 ease-in-out'>&copy;All right reserved Music Artist</p> 
    </div>
  )
}

export default Footer
