import React, { useState } from 'react'
import ContactForm from './components/ContactForm'

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (

    <div className="min-h-screen bg-[#FFF5F2]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FFF5F2]/90 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <img src="/logo.png" alt="V Films" className="h-8" />

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-gray-700 hover:text-[#FF5722] transition-all">Services</a>
              <a href="#stories" className="text-gray-700 hover:text-[#FF5722] transition-all">Their Stories</a>
              <a href="#about" className="text-gray-700 hover:text-[#FF5722] transition-all">Our Story</a>
              <a href="#varnan" className="text-gray-700 hover:text-[#FF5722] transition-all">Varnan</a>
              <button 
                onClick={scrollToContact}
                className="bg-[#FF5722] text-white px-6 py-2 rounded-full hover:bg-[#F4511E] transition-all flex items-center gap-2"
              >
                Let's Talk
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pt-4 pb-6">
              <div className="flex flex-col gap-4">
                <a href="#services" className="text-gray-700 hover:text-[#FF5722] transition-all" onClick={() => setIsMenuOpen(false)}>Services</a>
                <a href="#stories" className="text-gray-700 hover:text-[#FF5722] transition-all" onClick={() => setIsMenuOpen(false)}>Their Stories</a>
                <a href="#about" className="text-gray-700 hover:text-[#FF5722] transition-all" onClick={() => setIsMenuOpen(false)}>Our Story</a>
                <a href="#varnan" className="text-gray-700 hover:text-[#FF5722] transition-all" onClick={() => setIsMenuOpen(false)}>Varnan</a>
                <button 
                  onClick={scrollToContact}
                  className="bg-[#FF5722] text-white px-6 py-2 rounded-full hover:bg-[#F4511E] transition-all flex items-center gap-2 w-fit"
                >
                  Let's Talk
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
         

      {/* Hero Section */}
      <section className="pt-24 lg:pt-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] leading-tight text-gray-800 mb-6">
              Varnan is where stories find their voice and form
            </h1>
            <div className="text-[#FF5722] text-lg md:text-xl mb-8">
              Films . Brands . Art
            </div>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mx-auto">
              Since 2009, V've been telling stories - stories of people, their journeys, and the places that shape them. 
              Some begin in polished boardrooms, others in humble village squares, but every story starts the same way - by 
              listening with intention. V believes it takes trust, patience, and an eye for the unseen to capture what truly matters. 
              V doesn't just tell stories - V honors them.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">Join the Story</h2>
            <p className="text-gray-600 text-base md:text-lg mb-2">
              Whether you have an idea, a question, or simply want to explore how V can work together, V're just a message away.
            </p>
            <p className="text-gray-600 text-base md:text-lg mb-2">Let's catch up over coffee.</p>
            <p className="text-gray-600 text-base md:text-lg mb-12">Great stories always begin with a good conversation</p>
            <div className="max-w-xl mx-auto">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App