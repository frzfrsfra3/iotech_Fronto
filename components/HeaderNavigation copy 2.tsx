'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import { toggleLanguage } from '@/redux/Slices/languageSlice'

export default function HeaderNavigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false)
  const { currentLang } = useSelector((state: RootState) => state.language)
  const dispatch = useDispatch()
  const router = useRouter()

  const isRTL = currentLang === 'ar'

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const services = [
    { name: 'Legal Consultations', name_ar: 'استشارات قانونية', href: '/services/legal' },
    { name: 'Corporate Services', name_ar: 'خدمات الشركات', href: '/services/corporate' },
    { name: 'Family Law', name_ar: 'القانون الأسري', href: '/services/family' },
    { name: 'Criminal Defense', name_ar: 'الدفاع الجنائي', href: '/services/criminal' },
    { name: 'Real Estate Law', name_ar: 'قانون العقارات', href: '/services/real-estate' },
    { name: 'Business Contracts', name_ar: 'عقود الأعمال', href: '/services/contracts' }
  ]

  return (
    <nav className={`bg-primary-dark text-white ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <img src="/logo.png" alt="Law Firm" className="h-12" />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 rtl:space-x-reverse items-center">
            <a href="/" className="hover:text-primary-brown transition-colors duration-300 font-medium py-2">
              {isRTL ? 'الرئيسية' : 'Home'}
            </a>
            
            {/* Services Dropdown with Big Brown Rectangle */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <button className="hover:text-primary-brown transition-colors duration-300 font-medium py-2 flex items-center">
                {isRTL ? 'خدماتنا' : 'Services'}
                <svg className={`w-[100%] h-4 ml-2 rtl:mr-2 rtl:ml-0 transition-transform ${isServicesDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Big Brown Dropdown Menu */}
              {isServicesDropdownOpen && (
                <div className="absolute top-full left-1/2 rtl:right-1/2 rtl:left-auto transform -translate-x-1/2 rtl:translate-x-1/2 mt-2 w-80 bg-[#5D4037] rounded-lg shadow-2xl z-50 border border-brown-300">
                  <div className="p-4">
                    <h3 className="text-white font-bold text-lg mb-4 border-b border-brown-300 pb-2">
                      {isRTL ? 'خدماتنا' : 'Our Services'}
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {services.map((service, index) => (
                        <a
                          key={index}
                          href={service.href}
                          className="block px-4 py-3 text-white hover:bg-brown-600 rounded-md transition-colors duration-200 border-l-2 border-transparent hover:border-primary-brown rtl:border-r-2 rtl:border-l-0"
                        >
                          <div className="font-medium">{isRTL ? service.name_ar : service.name}</div>
                          <div className="text-sm text-brown-200 mt-1 opacity-0 hover:opacity-100 transition-opacity duration-200">
                            {isRTL ? 'اكتشف المزيد →' : 'Discover more →'}
                          </div>
                        </a>
                      ))}
                    </div>
                    
                    {/* View All Button */}
                    <div className="mt-4 pt-3 border-t border-brown-300">
                      <a
                        href="/services"
                        className="block text-center bg-brown-600 text-white px-4 py-2 rounded-md hover:bg-brown-700 transition-colors duration-200 font-medium"
                      >
                        {isRTL ? 'عرض جميع الخدمات' : 'View All Services'}
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a href="/team" className="hover:text-primary-brown transition-colors duration-300 font-medium py-2">
              {isRTL ? 'فريقنا' : 'Our Team'}
            </a>
            
            <a href="/about" className="hover:text-primary-brown transition-colors duration-300 font-medium py-2">
              {isRTL ? 'من نحن' : 'About Us'}
            </a>
            
            <a href="/blog" className="hover:text-primary-brown transition-colors duration-300 font-medium py-2">
              {isRTL ? 'المدونة' : 'Blog'}
            </a>
            
            <a href="/contact" className="hover:text-primary-brown transition-colors duration-300 font-medium py-2">
              {isRTL ? 'اتصل بنا' : 'Contact Us'}
            </a>
          </div>

          {/* Search and Language */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {/* Search */}
            <div className="relative">
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 hover:bg-brown-800 rounded-full transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              
              {isSearchOpen && (
                <form 
                  onSubmit={handleSearch} 
                  className="absolute right-0 rtl:left-0 rtl:right-auto top-full mt-2 z-50"
                >
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={isRTL ? 'ابحث في الخدمات والمقالات...' : 'Search services and articles...'}
                      className="bg-white text-black px-4 py-3 pr-12 rounded-lg border-2 border-brown-300 focus:outline-none focus:ring-2 focus:ring-primary-brown w-80 shadow-lg"
                      dir={isRTL ? 'rtl' : 'ltr'}
                      autoFocus
                    />
                    <button 
                      type="submit"
                      className="absolute right-3 rtl:left-3 rtl:right-auto top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-primary-brown transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => dispatch(toggleLanguage())}
              className="px-4 py-2 border-2 border-white rounded-lg hover:bg-primary-brown hover:border-primary-brown transition-all duration-300 font-medium min-w-[60px]"
            >
              {currentLang === 'en' ? 'العربية' : 'English'}
            </button>

            {/* Book Appointment Button */}
            <button className="bg-primary-brown px-6 py-2 rounded-lg hover:bg-brown-700 transition-colors duration-300 font-medium">
              {isRTL ? 'احجز موعد' : 'Book Appointment'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}