import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import FloatingButtons from '../components/FloatingButtons'
import PageTransition from '../components/PageTransition'
import BookingForm from '../components/BookingForm'
import ContactComponent from '../components/Contact'

const ContactPage = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Helmet>
        <title>Book Now & Contact Us - KRISHNA CAR SERVICE</title>
        <meta name="description" content="Book a premium car rental ride online. Send your request to +91 8210620168 via WhatsApp or call us directly." />
      </Helmet>

      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <PageTransition>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <div className="pt-20">
            <BookingForm />
            <ContactComponent />
          </div>
          <Footer />
          <FloatingButtons />
        </PageTransition>
      )}
    </>
  )
}

export default ContactPage
