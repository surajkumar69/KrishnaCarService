import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import FloatingButtons from '../components/FloatingButtons'
import PageTransition from '../components/PageTransition'
import ServicesComponent from '../components/Services'

const ServicesPage = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Helmet>
        <title>Services - KRISHNA CAR SERVICE</title>
        <meta name="description" content="Explore our range of premium car rental services including airport transfers, outstation tours, wedding cars, corporate rentals and more in Kolkata." />
      </Helmet>

      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <PageTransition>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <div className="pt-20">
            <ServicesComponent />
          </div>
          <Footer />
          <FloatingButtons />
        </PageTransition>
      )}
    </>
  )
}

export default ServicesPage
