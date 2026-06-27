import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import FloatingButtons from '../components/FloatingButtons'
import PageTransition from '../components/PageTransition'
import FleetComponent from '../components/Fleet'

const FleetPage = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Helmet>
        <title>Our Fleet - KRISHNA CAR SERVICE</title>
        <meta name="description" content="View our premium Toyota Innova Crysta rental vehicle. Well-maintained cars with professional drivers in Kolkata." />
      </Helmet>

      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <PageTransition>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <div className="pt-20">
            <FleetComponent />
          </div>
          <Footer />
          <FloatingButtons />
        </PageTransition>
      )}
    </>
  )
}

export default FleetPage
