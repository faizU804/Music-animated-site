'use client'
import Link from 'next/link'
import React from 'react'
import { HoverEffect } from './ui/card-hover-effect'

function UpcomingWebinars() {

    const featuredWebinar = [
    {
        title: "Mastering Modal Jazz Improvisation",
        description: "A deep-dive into the melodic and harmonic structures of modal jazz, focusing on Lydian and Dorian modes for expressive soloing.",
        slug: "mastering-modal-jazz-improvisation-advanced",
        isFeatured: true
    },
    {
        title: "Advanced Rhythm and Polymeters",
        description: "Explore complex time signatures, cross-rhythms, and polyrhythms to add sophisticated rhythmic depth to your compositions and performance.",
        slug: "advanced-rhythm-polymeters-composition",
        isFeatured: true
    },
    {
        title: "Advanced Rhythm and Polymeters",
        description: "Explore complex time signatures, cross-rhythms, and polyrhythms to add sophisticated rhythmic depth to your compositions and performance.",
        slug: "advanced-rhythm-polymeters-composition",
        isFeatured: true
    },
    {
        title: "Introduction to Orchestration and Scoring",
        description: "Learn the fundamentals of writing for a full orchestra, covering instrument ranges, transposition, and dynamic blending across sections.",
        slug: "intro-to-orchestration-and-scoring",
        isFeatured: true
    },
    {
        title: "Synthesis and Sound Design for Electronic Music",
        description: "An intensive course on subtractive, additive, and FM synthesis techniques to create unique patches for modern electronic genres.",
        slug: "synthesis-sound-design-electronic-music",
        isFeatured: true
    },
    {
        title: "The Harmonic Language of Debussy and Ravel",
        description: "Analyze the unique extended harmonies, whole-tone, and pentatonic scales used by the great Impressionist composers.",
        slug: "debussy-ravel-harmonic-language",
        isFeatured: true
    },
    {
        title: "Music Production: Mixing and Mastering Fundamentals",
        description: "A practical guide to achieving a professional final product, covering EQ, compression, limiting, and stereo field management.",
        slug: "music-production-mixing-mastering-guide",
        isFeatured: true
    },
    {
        title: "Fretboard Theory for Guitarists (All Levels)",
        description: "Visually map the entire fretboard to instantly understand scales, chords, and arpeggios, unlocking total improvisational freedom.",
        slug: "fretboard-theory-for-guitarists-visual",
        isFeatured: true
    },
    {
        title: "Developing Perfect Pitch: Techniques and Exercises",
        description: "Structured drills and listening exercises designed to significantly improve relative pitch and work towards absolute pitch recognition.",
        slug: "developing-perfect-pitch-techniques",
        isFeatured: true
    },
];


  return (
    <div className='p-12 bg-gray-900 '>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
                <div className='text-center'>
                    <h2 className='text-base text-teal-600 font-semibold tracking-wide uppercase'>Featured Webinars</h2>
                    <p className='text-base text-teal-600 font-semibold tracking-wide uppercase'>Enhacne your musical journey</p>
                </div>
                
                {/* main cards are here */}
                
                <div className='m-10'>
                    <HoverEffect items = {featuredWebinar.map(webinar => ( 
                        {
                            title : webinar.title,
                            description : webinar.description,
                            link : "/"
                       } 
                    ))}/>
                </div>

                {/* ends here */}
                <div className='mt-10 text-center'>
                    <Link href={"/"} className='px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-200 transition duration-200 ease-in'>
                        View All Webinars
                    </Link>
                </div>
        </div>
    </div>
  )
}

export default UpcomingWebinars
