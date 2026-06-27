import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import FloatingButtons from '../components/FloatingButtons'
import PageTransition from '../components/PageTransition'
import AboutComponent from '../components/About'

const About = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Helmet>
        <title>About Us - KRISHNA CAR SERVICE</title>
        <meta name="description" content="Learn about KRISHNA CAR SERVICE - Kolkata's premium car rental service provider with years of experience in luxury transportation." />
      </Helmet>

      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <PageTransition>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <div className="pt-20">
            <AboutComponent />
          </div>
          <Footer />
          <FloatingButtons />
        </PageTransition>
      )}
    </>
  )
}

export default About
