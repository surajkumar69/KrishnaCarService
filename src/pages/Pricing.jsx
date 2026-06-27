import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import FloatingButtons from '../components/FloatingButtons'
import PageTransition from '../components/PageTransition'
import PricingComponent from '../components/Pricing'

const PricingPage = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Helmet>
        <title>Pricing Catalogue - KRISHNA CAR SERVICE</title>
        <meta name="description" content="Get custom quotes and check best deals for premium car rental services in Kolkata. Call for today's special offer!" />
      </Helmet>

      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <PageTransition>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <div className="pt-20">
            <PricingComponent />
          </div>
          <Footer />
          <FloatingButtons />
        </PageTransition>
      )}
    </>
  )
}

export default PricingPage
