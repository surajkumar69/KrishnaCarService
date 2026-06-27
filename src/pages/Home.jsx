import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import Fleet from '../components/Fleet'
import Pricing from '../components/Pricing'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import BookingForm from '../components/BookingForm'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import FloatingButtons from '../components/FloatingButtons'
import PageTransition from '../components/PageTransition'

const Home = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Helmet>
        <title>KRISHNA CAR SERVICE - Premium Car Rental in Kolkata</title>
        <meta name="description" content="KRISHNA CAR SERVICE - Premium Car Rental Service in Kolkata. Luxury Cars, Professional Drivers, Affordable Prices, 24×7 Service" />
        <meta name="keywords" content="car rental kolkata, luxury car rental, airport pickup, wedding cars, corporate rental" />
        <meta property="og:title" content="KRISHNA CAR SERVICE - Premium Car Rental in Kolkata" />
        <meta property="og:description" content="Luxury Cars • Professional Drivers • Affordable Prices • 24×7 Service" />
        <meta property="og:type" content="website" />
      </Helmet>

      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <PageTransition>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <Fleet />
          <Pricing />
          <Gallery />
          <Testimonials />
          <FAQ />
          <BookingForm />
          <Contact />
          <Footer />
          <FloatingButtons />
        </PageTransition>
      )}
    </>
  )
}

export default Home
