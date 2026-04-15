import React, { useState, useEffect } from 'react'
import { Code, Menu, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'
import { scrollToSection, useScrollSpy } from '../../hooks/useScrollSpy'

const Navbar = () => {

  const [isMenuOption, setIsMenuOption] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useScrollSpy(NAV_LINKS.map(link => link.id));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMenuOption(false);
  };


  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] w-full py-4 transition-all duration-300 ${isScrolled ? 'bg-black/30 backdrop-blur-lg' : 'bg-transparent'}`}
      style={{ transform: 'translate3d(0,0,0)' }}
    >
      <div className='max-w-[1320px] mx-auto px-5'>
        <div className='flex items-center justify-between'>

          {/* Logo */}
          <div className='flex items-center gap-4'>
            <Code className='w-6 h-6 text-primary' />

            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className='text-2xl font-bold bg-linear-to-r from-primary via-primary/50 to-primary/40 bg-clip-text text-transparent hover:opacity-80 transition-opacity'
              aria-label="home">
              {/* {PERSONAL_INFO.name.split(' ')[0]} */}
              Software Engineer
            </button>
          </div>

          {/* Desktop navigation */}
          <nav className='hidden md:flex items-center gap-7'>
            {NAV_LINKS.map((link => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-base font-medium transition-all duration-300 ${activeSection === link.id ? 'text-white' : 'text-white/70 hover:text-white'}`}  >
                {link.label}
              </button>
            )))}
          </nav>

          {/* Desktop CTA Button */}
          <div className='hidden md:flex items-center gap-2'>
            <button
              onClick={() => handleNavClick('contact')}
              className='px-7 py-3.5 bg-white text-[#212121] font-medium text-base rounded-[17px] border-white hover:bg-white/90 transition-all duration-300 '>
              Let's Talk
            </button>
          </div>


          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOption(!isMenuOption)}
            className='md:hidden p-4 text-white hover:text-white/80 transition-colors'
            aria-label='menu'
            aria-expanded={isMenuOption}
          >
            {isMenuOption ? <X className='w-6 h-6 cursor-pointer' /> : <Menu className='w-6 h-6 cursor-pointer' />}

          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${isMenuOption ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className='bg-black/95 backdrop-blur-lg border-t border-white/10 px-5 py-8 space-y-4'>
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block cursor-pointer w-full text-left px-4 py-2 rounded-lg font-medium transition-all duration-300 ${activeSection === link.id ? 'text-white bg-white/10 ' : 'text-white/70 hover:text-white hover:bg-white/17'}`}
            >
              {link.label}
            </button>
          ))}
          
          {/* Mobile Full-Width Button */}
          <div className='pt-6'>
            <button
              onClick={() => handleNavClick('contact')}
              className='w-full px-7 py-4 bg-white cursor-pointer text-[#212121] font-bold text-base rounded-[17px] border-white hover:bg-white/90 transition-all duration-500 shadow-xl'>
              Connect Me
            </button>
          </div>
        </div>
      </div>

    </nav>
  )
}

export default Navbar