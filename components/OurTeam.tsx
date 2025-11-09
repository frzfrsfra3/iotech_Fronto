'use client'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'

interface TeamMember {
  id: string
  name: string
  name_ar: string
  position: string
  position_ar: string
  bio: string
  bio_ar: string
  image: string
  slug: string
}

export default function OurTeam() {
  const { currentLang } = useSelector((state: RootState) => state.language)
  const isRTL = currentLang === 'ar'

  // Sample data - replace with actual API call
  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Ahmed Al-Mansoori',
      name_ar: 'أحمد المنصوري',
      position: 'Senior Legal Consultant',
      position_ar: 'مستشار قانوني أول',
      bio: 'Specialized in corporate law with over 15 years of experience.',
      bio_ar: 'متخصص في القانون التجاري مع أكثر من 15 سنة خبرة.',
      image: '/team/member1.jpg',
      slug: 'ahmed-al-mansoori'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      name_ar: 'سارة جونسون',
      position: 'Family Law Expert',
      position_ar: 'خبيرة في القانون الأسري',
      bio: 'Expert in family law and personal rights cases.',
      bio_ar: 'خبيرة في قضايا القانون الأسري والحقوق الشخصية.',
      image: '/team/member2.jpg',
      slug: 'sarah-johnson'
    },
    {
      id: '3',
      name: 'Mohammed Hassan',
      name_ar: 'محمد حسن',
      position: 'Criminal Defense Lawyer',
      position_ar: 'محامي دفاع جنائي',
      bio: 'Specialized in criminal defense and human rights.',
      bio_ar: 'متخصص في الدفاع الجنائي وقضايا حقوق الإنسان.',
      image: '/team/member3.jpg',
      slug: 'mohammed-hassan'
    }
  ]

  return (
    <div className="component-13 relative bg-primary-dark text-white py-16">
      <div className="rectangle-9 absolute inset-0 bg-black opacity-50"></div>
      
      <div className="relative container mx-auto px-4 z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="trusted-by-over-500 text-3xl md:text-4xl font-bold mb-4">
            {isRTL ? 'فريقنا' : 'Our Team'}
          </div>
          
          <div className="startup-framework-in max-w-2xl mx-auto text-gray-300 leading-relaxed">
            {isRTL 
              ? 'نحن فريق من المحامين والمستشارين القانونيين المتخصصين ذوي الخبرة الواسعة في مختلف المجالات القانونية'
              : 'We are a team of specialized lawyers and legal consultants with extensive experience in various legal fields'
            }
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div 
              key={member.id}
              className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
            >
              {/* Member Image */}
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={isRTL ? member.name_ar : member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Social Icons - Hover effect */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3 rtl:space-x-reverse opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="bg-primary-brown p-2 rounded-full hover:bg-brown-700 transition">
                    <img src="/icons/linkedin.svg" alt="LinkedIn" className="w-4 h-4" />
                  </button>
                  <button className="bg-primary-brown p-2 rounded-full hover:bg-brown-700 transition">
                    <img src="/icons/twitter.svg" alt="Twitter" className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Member Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  {isRTL ? member.name_ar : member.name}
                </h3>
                <p className="text-primary-brown font-semibold mb-3">
                  {isRTL ? member.position_ar : member.position}
                </p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {isRTL ? member.bio_ar : member.bio}
                </p>
                
                {/* View Profile Button */}
                <button className="mt-4 text-primary-brown hover:text-brown-300 font-semibold transition flex items-center">
                  {isRTL ? 'عرض الملف الشخصي' : 'View Profile'}
                  <svg 
                    className={`w-4 h-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Team Button */}
        <div className="text-center mt-12">
          <button className="bg-primary-brown text-white px-8 py-3 rounded-lg hover:bg-brown-700 transition font-semibold">
            {isRTL ? 'عرض كل الفريق' : 'View All Team'}
          </button>
        </div>
      </div>

      {/* Decorative Vectors */}
      <img className="vector absolute top-10 left-10 opacity-20" src="/vector0.svg" alt="" />
      <img className="vector2 absolute bottom-10 right-10 opacity-20" src="/vector1.svg" alt="" />
      <img className="mask-group absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10" src="/mask-group0.svg" alt="" />
    </div>
  )
}