'use client'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'

interface Client {
  id: string
  name: string
  name_ar: string
  logo: string
  testimonial?: string
  testimonial_ar?: string
  type: 'logo' | 'testimonial'
}

export default function Clients() {
  const { currentLang } = useSelector((state: RootState) => state.language)
  const isRTL = currentLang === 'ar'

  // Sample clients data
  const clients: Client[] = [
    {
      id: '1',
      name: 'Al Nahdi Group',
      name_ar: 'مجموعة النهدي',
      logo: '/clients/nahdi-logo.png',
      type: 'logo'
    },
    {
      id: '2',
      name: 'Saudi Telecom',
      name_ar: 'الاتصالات السعودية',
      logo: '/clients/stc-logo.png',
      type: 'logo'
    },
    {
      id: '3',
      name: 'Al Rajhi Bank',
      name_ar: 'مصرف الراجحي',
      logo: '/clients/rajhi-logo.png',
      type: 'logo'
    },
    {
      id: '4',
      name: 'Mohammed Ali',
      name_ar: 'محمد علي',
      logo: '/clients/client1.jpg',
      type: 'testimonial',
      testimonial: 'Professional legal services that helped our company navigate complex regulatory requirements.',
      testimonial_ar: 'خدمات قانونية احترافية ساعدت شركتنا في التعامل مع المتطلبات التنظيمية المعقدة.'
    },
    {
      id: '5',
      name: 'Fatima Abdullah',
      name_ar: 'فاطمة عبدالله',
      logo: '/clients/client2.jpg',
      type: 'testimonial',
      testimonial: 'Excellent support in family law matters. Highly recommended for their expertise and compassion.',
      testimonial_ar: 'دعم ممتاز في قضايا القانون الأسري. موصى به بشدة لخبرتهم وتعاطفهم.'
    }
  ]

  const logoClients = clients.filter(client => client.type === 'logo')
  const testimonialClients = clients.filter(client => client.type === 'testimonial')

  return (
    <div className="clients-section bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {isRTL ? 'عملاؤنا' : 'Our Clients'}
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            {isRTL 
              ? 'نفتخر بشراكتنا مع مجموعة من أبرز الشركات والأفراد'
              : 'We pride ourselves on partnering with leading companies and individuals'
            }
          </p>
        </div>

        {/* Logo Clients Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold mb-8 text-center text-primary-brown">
            {isRTL ? 'الشركاء' : 'Partners'}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-center">
            {logoClients.map((client) => (
              <div 
                key={client.id}
                className="bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-all duration-300 flex items-center justify-center h-32"
              >
                <img 
                  src={client.logo} 
                  alt={isRTL ? client.name_ar : client.name}
                  className="max-h-16 max-w-full object-contain filter grayscale hover:grayscale-0 transition"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-xl font-semibold mb-8 text-center text-primary-brown">
            {isRTL ? 'آراء العملاء' : 'Client Testimonials'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialClients.map((client) => (
              <div 
                key={client.id}
                className="bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                  <img 
                    src={client.logo} 
                    alt={isRTL ? client.name_ar : client.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      "{isRTL ? client.testimonial_ar : client.testimonial}"
                    </p>
                    <div className="text-primary-brown font-semibold">
                      {isRTL ? client.name_ar : client.name}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="bg-white/5 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary-brown mb-2">500+</div>
            <div className="text-gray-300">
              {isRTL ? 'عميل راضي' : 'Happy Clients'}
            </div>
          </div>
          <div className="bg-white/5 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary-brown mb-2">15+</div>
            <div className="text-gray-300">
              {isRTL ? 'سنة خبرة' : 'Years Experience'}
            </div>
          </div>
          <div className="bg-white/5 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary-brown mb-2">1000+</div>
            <div className="text-gray-300">
              {isRTL ? 'قضية ناجحة' : 'Cases Solved'}
            </div>
          </div>
          <div className="bg-white/5 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary-brown mb-2">98%</div>
            <div className="text-gray-300">
              {isRTL ? 'معدل النجاح' : 'Success Rate'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}