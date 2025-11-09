// components/HeaderNavigation.tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store'

export default function HeaderNavigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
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

  return (
    <nav className={`bg-primary-dark text-white ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <img src="/logo.png" alt="Law Firm" className="h-12" />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 rtl:space-x-reverse">
            <a href="/" className="hover:text-primary-brown transition">
              {isRTL ? 'الرئيسية' : 'Home'}
            </a>
            
            {/* Services Dropdown */}
            <div className="relative group">
              <button className="hover:text-primary-brown transition flex items-center">
                {isRTL ? 'خدماتنا' : 'Services'}
                <svg className="w-4 h-4 ml-1 rtl:mr-1 rtl:ml-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute hidden group-hover:block bg-primary-brown mt-2 py-2 w-48 rounded shadow-lg">
                <a href="/services/legal" className="block px-4 py-2 hover:bg-brown-700">
                  {isRTL ? 'استشارات قانونية' : 'Legal Consultations'}
                </a>
                <a href="/services/corporate" className="block px-4 py-2 hover:bg-brown-700">
                  {isRTL ? 'خدمات الشركات' : 'Corporate Services'}
                </a>
              </div>
            </div>

            <a href="/team" className="hover:text-primary-brown transition">
              {isRTL ? 'فريقنا' : 'Our Team'}
            </a>
            <a href="/contact" className="hover:text-primary-brown transition">
              {isRTL ? 'اتصل بنا' : 'Contact Us'}
            </a>
          </div>

          {/* Search and Language */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {/* Search */}
            <div className="relative">
              <button onClick={() => setIsSearchOpen(!isSearchOpen)}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              
              {isSearchOpen && (
                <form onSubmit={handleSearch} className="absolute right-0 rtl:left-0 rtl:right-auto top-full mt-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isRTL ? 'ابحث...' : 'Search...'}
                    className="bg-white text-black px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-primary-brown w-64"
                  />
                </form>
              )}
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => dispatch(toggleLanguage())}
              className="px-3 py-1 border border-white rounded hover:bg-primary-brown transition"
            >
              {currentLang === 'en' ? 'AR' : 'EN'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}