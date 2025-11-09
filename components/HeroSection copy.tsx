'use client'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import { useState } from 'react'
// import './vars.css';
// import './style.css';
export default function HeroSection() {
  const { currentLang } = useSelector((state: RootState) => state.language)
  const isRTL = currentLang === 'ar'
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      title: "Lorem Ipsum",
      title_ar: "لوريم إيبسوم",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      description_ar: "لوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة الطباعة والتنضيد. كان لوريم إيبسوم النص القياسي في الصناعة منذ القرن الخامس عشر",
      image: "/image1.png"
    },
    {
      id: 2,
      title: "Professional Legal Services",
      title_ar: "خدمات قانونية احترافية",
      description: "Expert legal consultation for all your business and personal needs",
      description_ar: "استشارات قانونية متخصصة لجميع احتياجاتك التجارية والشخصية",
      image: "/hero-slide2.jpg"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="group-1000003392 relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <img 
        className="image absolute inset-0 w-full h-full object-cover" 
        src="/image0.png" 
        alt="Background" 
      />
      
      {/* Navigation Component */}
      <div className="component-7 relative z-20">
        <div className="group-1000003351">
          <div className="middle-fill">
            <div className="rectangle"></div>
            <div className="sign-up">
              {isRTL ? 'احجز موعد' : 'Book Appointment'}
            </div>
          </div>
          <div className="group-1000003321"></div>
        </div>
        
        <img 
          className="group-1000003368" 
          src="/group-10000033680.svg" 
          alt="Logo" 
        />
        
        <div className="rectangle-6242"></div>
        
        {/* Navigation Links */}
        <div className="component-2">
          <div className="features">
            {isRTL ? 'من نحن' : 'About us'}
          </div>
          <img className="line-30" src="/line-300.svg" alt="" />
        </div>
        
        <div className="component-3">
          <div className="features2">
            {isRTL ? 'خدماتنا' : 'Services'}
          </div>
          <img className="line-302" src="/line-301.svg" alt="" />
        </div>
        
        <div className="component-4">
          <div className="features2">
            {isRTL ? 'فريقنا' : 'Our Team'}
          </div>
          <img className="line-303" src="/line-302.svg" alt="" />
        </div>
        
        <div className="component-5">
          <div className="features2">
            {isRTL ? 'المدونة' : 'Blog'}
          </div>
          <img className="line-304" src="/line-303.svg" alt="" />
        </div>
        
        <div className="component-6">
          <div className="features2">
            {isRTL ? 'اتصل بنا' : 'Contact us'}
          </div>
          <img className="line-305" src="/line-304.svg" alt="" />
        </div>
        
        <div className="component-1">
          <div className="features2">
            {isRTL ? 'الرئيسية' : 'Home'}
          </div>
          <img className="line-306" src="/line-305.svg" alt="" />
        </div>
      </div>

      {/* Hero Content Slider */}
      <div className="group-1000003391 relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            
            {/* Text Content */}
            <div className={`text flex-1 ${isRTL ? 'lg:order-2 lg:text-right' : 'lg:order-1 lg:text-left'} text-center lg:text-left mb-8 lg:mb-0`}>
              <div className="forget-about-code text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                {isRTL ? slides[currentSlide].title_ar : slides[currentSlide].title}
              </div>
              
              <div className="startup-framework-gi text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
                {isRTL ? slides[currentSlide].description_ar : slides[currentSlide].description}
              </div>

              {/* CTA Buttons */}
              <div className={`flex ${isRTL ? 'justify-end' : 'justify-start'} space-x-4 rtl:space-x-reverse mb-8`}>
                <button className="bg-primary-brown text-white px-8 py-4 rounded-lg hover:bg-brown-700 transition-all duration-300 font-semibold text-lg">
                  {isRTL ? 'ابدأ الآن' : 'Get Started'}
                </button>
                <button className="border border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-black transition-all duration-300 font-semibold text-lg">
                  {isRTL ? 'تعرف أكثر' : 'Learn More'}
                </button>
              </div>
            </div>

            {/* Image Content */}
            <div className={`flex-1 ${isRTL ? 'lg:order-1' : 'lg:order-2'} flex justify-center`}>
              <img 
                className="image2 w-full max-w-lg lg:max-w-xl rounded-lg shadow-2xl" 
                src={slides[currentSlide].image} 
                alt={isRTL ? slides[currentSlide].title_ar : slides[currentSlide].title}
              />
            </div>
          </div>
        </div>

        {/* Slider Arrows */}
        <div className="arrows absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4 rtl:space-x-reverse">
          <button 
            onClick={prevSlide}
            className="fa-angle-left w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={nextSlide}
            className="fa-angle-right w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 rtl:space-x-reverse">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-primary-brown' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>
    </div>
  )
}