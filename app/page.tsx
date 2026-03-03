import Navbar from '@/components/Navbar'
import React from 'react'
import Hero from '@/components/Hero'
import Comparison from '@/components/Comparison'
import Features from '@/components/Features'
import Footer from '@/components/Footer'

const page = () => {
  return (
    <main className="bg-black overflow-x-hidden">
      <Navbar />
      <Hero />
      <Comparison />
      <Features />
      <Footer />
    </main>
  )
}

export default page
