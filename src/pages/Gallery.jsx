import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import FloatingButtons from '../components/FloatingButtons'
import PageTransition from '../components/PageTransition'
import GalleryComponent from '../components/Gallery'

const GalleryPage = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Helmet>
        <title>Gallery - KRISHNA CAR SERVICE</title>
        <meta name="description" content="View images of our premium Toyota Innova Crysta rental vehicle. Clean, sanitized cabins and luxury passenger comfort." />
      </Helmet>

      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <PageTransition>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <div className="pt-20">
            <GalleryComponent />
          </div>
          <Footer />
          <FloatingButtons />
        </PageTransition>
      )}
    </>
  )
}

export default GalleryPage
