// components/SubscriptionForm.tsx
'use client'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store/store'

const SubscriptionSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
})

export default function SubscriptionForm() {
  const dispatch = useDispatch()
  const { currentLang } = useSelector((state: RootState) => state.language)
  const { loading, error, success } = useSelector((state: RootState) => state.subscription)

  const isRTL = currentLang === 'ar'

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: SubscriptionSchema,
    onSubmit: async (values) => {
      try {
        await dispatch(subscribeEmail(values.email)).unwrap()
        formik.resetForm()
      } catch (err) {
        // Error handled by Redux
      }
    },
  })

  return (
    <div className={`bg-primary-dark text-white p-6 rounded-lg ${isRTL ? 'rtl' : 'ltr'}`}>
      <h3 className="text-xl font-bold mb-4">
        {isRTL ? 'اشترك في نشرتنا' : 'Subscribe to our newsletter'}
      </h3>
      
      <form onSubmit={formik.handleSubmit} className="flex flex-col space-y-4">
        <div>
          <input
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder={isRTL ? 'بريدك الإلكتروني' : 'Your email address'}
            className="w-full px-4 py-2 rounded text-black focus:outline-none focus:ring-2 focus:ring-primary-brown"
            dir={isRTL ? 'rtl' : 'ltr'}
          />
          {formik.touched.email && formik.errors.email && (
            <div className="text-red-400 text-sm mt-1">{formik.errors.email}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-primary-brown text-white px-6 py-2 rounded hover:bg-brown-700 transition disabled:opacity-50"
        >
          {loading ? (isRTL ? 'جاري الإرسال...' : 'Submitting...') : (isRTL ? 'اشترك' : 'Subscribe')}
        </button>

        {error && (
          <div className="text-red-400 text-sm">
            {error === 'DUPLICATE_EMAIL' 
              ? (isRTL ? 'هذا البريد مسجل مسبقاً' : 'This email is already subscribed')
              : (isRTL ? 'حدث خطأ، حاول مرة أخرى' : 'An error occurred, please try again')
            }
          </div>
        )}

        {success && (
          <div className="text-green-400 text-sm">
            {isRTL ? 'تم الاشتراك بنجاح!' : 'Successfully subscribed!'}
          </div>
        )}
      </form>
    </div>
  )
}