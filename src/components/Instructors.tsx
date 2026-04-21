import React from 'react'
import { WavyBackground } from './ui/wavy-background'
import { AnimatedTooltip } from './ui/animated-tooltip';
const Instructor = [
  {
    id: 1,
    name: "Elara Rossi",
    designation: "Classical Piano Virtuoso",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    id: 2,
    name: "Kenji Tanaka",
    designation: "Jazz Guitar Master",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  },
  {
    id: 3,
    name: "Sofia Moreno",
    designation: "World Percussion Specialist",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91",
  },
  {
    id: 4,
    name: "Liam O'Connell",
    designation: "Audio Engineering Expert",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  },
  {
    id: 5,
    name: "Chen Wei",
    designation: "Modern Vocal Coach",
    image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e",
  },
];

function Instructors() {
  return (
    <div className='relative h-[40rem] overflow-hidden flex items-center justify-center'>
       <WavyBackground className='w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full'> 
            <h2 className='text-2xl font-serif md:text-4xl lg:text-6xl text-white font-bold text-center mb-8'>MEET OUR INSTRUCTORS HERE</h2>
            <p className='text-base md:text-lg text-white text-center mb-4'>Discover the talent professional who will guide your musical journey</p>
       <div className=' flex flex-row items-center justify-center mb-10 w-full'>
            <AnimatedTooltip items={Instructor}/>
        </div> 
       </WavyBackground>
      
    </div>
  )
}

export default Instructors
