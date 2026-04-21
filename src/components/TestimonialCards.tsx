'use client'
import React from 'react'
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { DottedGlowBackground } from './ui/dotted-glow-background';
import { BackgroundRippleEffect } from './ui/background-ripple-effect';
 
const musicSchoolTestimonials = [
    {
        quote: "The personalized coaching here transformed my understanding of harmony. I finally unlocked the secrets to advanced chord voicings in jazz piano.",
        name: "Jasmine Chen",
        title: 'Advanced Jazz Piano Student'
    },
    {
        quote: "Before joining, my guitar playing was stuck in a rut. The ear training modules and composition workshops elevated my ability to improvise across genres.",
        name: "Marcus 'Riff' Rodriguez",
        title: 'Electric Guitar & Composition'
    },
    {
        quote: "Learning music theory felt abstract until I started applying it directly to my songwriting. This school bridged the gap between knowledge and creativity perfectly.",
        name: "Chloe Vivaldi",
        title: 'Singer-Songwriter, Theory Focus'
    },
    {
        quote: "The emphasis on performance psychology helped me conquer my stage fright. Now, I look forward to recitals instead of dreading them.",
        name: "David 'Decrescendo' Lee",
        title: 'Classical Cello Performer'
    },
    {
        quote: "The studio production course was essential. I learned how mic placement and mastering techniques can completely change the emotional impact of a track.",
        name: "Anya Sharma",
        title: 'Music Production & Mixing'
    },
    {
        quote: "My instructor didn't just teach scales; they taught me how to find my unique voice on the instrument. It was a journey of self-discovery through music.",
        name: "Samuel 'Rhythm' Hayes",
        title: 'Percussion & World Music'
    },
    {
        quote: "This is the perfect blend of classical rigor and modern relevance. I apply my Baroque technique to playing modern pop—it's incredibly versatile.",
        name: "Elena Petrova",
        title: 'Baroque Violin & Modern Fiddle'
    },
    {
        quote: "As an adult learner, I appreciated the flexible schedule and patient teaching. It proved that it's never too late to pick up the saxophone and jam.",
        name: "Ben 'Smooth' Miller",
        title: 'Adult Saxophone Beginner'
    },
];
function MusicSchoolTestimonialCards() {
  return (
    <div className='h-[40rem] w-full dark:bg-black dark:bg-grid-white/[0.2] relative flex flex-col items-center justify-center overflow-hidden '>
         <DottedGlowBackground
        className="pointer-events-none mask-radial-to-90% mask-radial-at-center"
        opacity={1}
        gap={10}
        radius={1.6}
        colorLightVar="--color-neutral-500"
        glowColorLightVar="--color-neutral-600"
        colorDarkVar="--color-neutral-500"
        glowColorDarkVar="--color-sky-800"
        backgroundOpacity={0}
        speedMin={0.3}
        speedMax={1.6}
        speedScale={1}
      />
      <BackgroundRippleEffect />
     <h2 className='text-3xl font-bold text-center mb-8 z-10'>Here Our Harmony: Voices of Success !</h2>
    <div className='flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8'>
     <div className='w-full max-w-6xl'>
        <InfiniteMovingCards
        items={musicSchoolTestimonials}
        direction="right"
        speed="slow"
      />
     </div>
    </div>
    </div>
  )
}

export default MusicSchoolTestimonialCards
