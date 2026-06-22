import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ShieldAlert, Laptop } from 'lucide-react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (sectionId) => {
    setIsOpen(false)
    if (location.pathname !== '/') {
      navigate('/' + sectionId)
    } else {
      const element = document.querySelector(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-dark/90 backdrop-blur-md border-b border-dark-border py-4Shadow shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="bg-primary-600 p-2 rounded-xl text-white shadow-lg shadow-primary-600/30">
              <Laptop size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-l from-white to-primary-400 font-sans tracking-wide">
              Ahmed Rabie Studio
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => handleNavClick('#home')} className="text-slate-300 hover:text-primary-400 font-semibold transition-colors duration-200">الرئيسية</button>
            <button onClick={() => handleNavClick('#services')} className="text-slate-300 hover:text-primary-400 font-semibold transition-colors duration-200">خدماتنا</button>
            <button onClick={() => handleNavClick('#projects')} className="text-slate-300 hover:text-primary-400 font-semibold transition-colors duration-200">أعمالنا</button>
            <button onClick={() => handleNavClick('#contact')} className="text-slate-300 hover:text-primary-400 font-semibold transition-colors duration-200">اتصل بنا</button>
          </div>

          {/* Admin Dashboard CTA */}
          <div className="hidden md:flex items-center">
            <Link 
              to="/admin" 
              className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-blue-500 hover:from-primary-500 hover:to-blue-400 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-primary-600/25 hover:shadow-primary-600/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <ShieldAlert size={18} />
              <span>لوحة التحكم</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2 rounded-lg hover:bg-dark-hover focus:outline-none transition-colors duration-200"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`md:hidden fixed inset-0 top-20 bg-dark/95 backdrop-blur-lg z-40 transition-transform duration-300 border-t border-dark-border ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="px-4 pt-6 pb-8 space-y-6 flex flex-col items-center">
          <button onClick={() => handleNavClick('#home')} className="w-full text-center text-lg text-slate-300 hover:text-primary-400 py-3 border-b border-slate-800 transition-colors duration-200">الرئيسية</button>
          <button onClick={() => handleNavClick('#services')} className="w-full text-center text-lg text-slate-300 hover:text-primary-400 py-3 border-b border-slate-800 transition-colors duration-200">خدماتنا</button>
          <button onClick={() => handleNavClick('#projects')} className="w-full text-center text-lg text-slate-300 hover:text-primary-400 py-3 border-b border-slate-800 transition-colors duration-200">أعمالنا</button>
          <button onClick={() => handleNavClick('#contact')} className="w-full text-center text-lg text-slate-300 hover:text-primary-400 py-3 border-b border-slate-800 transition-colors duration-200">اتصل بنا</button>
          
          <Link 
            to="/admin" 
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-blue-500 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-primary-600/30"
          >
            <ShieldAlert size={20} />
            <span>لوحة التحكم Admin</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
