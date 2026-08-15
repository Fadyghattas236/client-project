/* eslint-disable no-unused-vars */
// src/pages/Contact/Contact.jsx
import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaWhatsapp, FaFacebook, FaTwitter, FaInstagram,
  FaArrowRight, FaCheckCircle, FaSpinner, FaUser,
  FaPaperPlane, FaGlobe, FaHeadset, FaShieldAlt,
  FaStar, FaHeart, FaRocket, FaSmile, FaLeaf,
  FaTimes, FaCheckDouble
} from 'react-icons/fa'
import FadeIn from '../../components/animations/FadeIn'

const Contact = () => {
  const formRef = useRef(null)
  
  // ===== حالة النموذج =====
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState(null)
  const [errors, setErrors] = useState({})
  const [showSuccessPopup, setShowSuccessPopup] = useState(false)
  const [progress, setProgress] = useState(0)

  // ===== Floating shapes =====
  const floatingShapes = [
    { id: 1, icon: FaStar, color: 'text-yellow-400', size: 'text-2xl', x: '10%', y: '20%', duration: 15 },
    { id: 2, icon: FaHeart, color: 'text-red-400', size: 'text-3xl', x: '85%', y: '30%', duration: 18 },
    { id: 3, icon: FaRocket, color: 'text-primary-gold', size: 'text-2xl', x: '15%', y: '70%', duration: 12 },
    { id: 4, icon: FaSmile, color: 'text-yellow-400', size: 'text-3xl', x: '90%', y: '75%', duration: 20 },
    { id: 5, icon: FaLeaf, color: 'text-green-400', size: 'text-2xl', x: '5%', y: '50%', duration: 16 },
    { id: 6, icon: FaGlobe, color: 'text-blue-400', size: 'text-2xl', x: '50%', y: '10%', duration: 14 },
  ]

  // ===== التحقق من صحة النموذج =====
  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'الاسم مطلوب'
    if (!formData.email.trim()) newErrors.email = 'البريد الإلكتروني مطلوب'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'بريد إلكتروني غير صحيح'
    if (!formData.message.trim()) newErrors.message = 'الرسالة مطلوبة'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ===== إرسال النموذج عبر واتساب =====
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setProgress(0)
    
    // محاكاة تقدم الإرسال
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 150)
    
    try {
      // ===== بناء رسالة واتساب =====
      const whatsappMessage = `🕌 *ماي سفرة - رسالة جديدة*
      
👤 *الاسم:* ${formData.name}
📧 *البريد الإلكتروني:* ${formData.email}
📞 *رقم الهاتف:* ${formData.phone || 'غير مدخل'}
📝 *الموضوع:* ${formData.subject || 'غير محدد'}

💬 *الرسالة:*
${formData.message}

---
📅 ${new Date().toLocaleString('ar-EG')}
📍 تم الإرسال من موقع ماي سفرة`

      // ===== إرسال عبر واتساب =====
      const encodedMessage = encodeURIComponent(whatsappMessage)
      const whatsappUrl = `https://wa.me/201289438440?text=${encodedMessage}`
      
      // فتح واتساب في نافذة جديدة (مخفية)
      const whatsappWindow = window.open(whatsappUrl, '_blank')
      
      // إغلاق النافذة بعد 2 ثانية
      setTimeout(() => {
        if (whatsappWindow) {
          whatsappWindow.close()
        }
      }, 2000)
      
      // عرض رسالة النجاح
      setTimeout(() => {
        setIsSubmitted(true)
        setShowSuccessPopup(true)
        setProgress(100)
        
        // تفريغ النموذج
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
        
        // إخفاء الرسالة بعد 5 ثواني
        setTimeout(() => {
          setShowSuccessPopup(false)
          setIsSubmitted(false)
          setProgress(0)
        }, 5000)
        
        setIsSubmitting(false)
      }, 1500)
      
    } catch (error) {
      console.error('❌ Error:', error)
      alert('حدث خطأ. حاول مرة أخرى.')
      setIsSubmitting(false)
      setProgress(0)
    }
  }

  // ===== معلومات التواصل =====
  const contactInfo = [
    { icon: FaMapMarkerAlt, title: 'العنوان', details: 'شبرا - شارع مصر - بجوار المدرسة', color: 'text-primary-gold' },
    { icon: FaPhone, title: 'الهاتف', details: '01012345678', color: 'text-primary-green' },
    { icon: FaEnvelope, title: 'البريد الإلكتروني', details: 'info@my-sofra.com', color: 'text-primary-terracotta' },
    { icon: FaClock, title: 'ساعات العمل', details: 'السبت - الخميس: 9ص - 12م', color: 'text-blue-500' },
  ]

  const socialLinks = [
    { icon: FaWhatsapp, color: 'bg-green-500', href: 'https://wa.me/201289438440' },
    { icon: FaFacebook, color: 'bg-[#1877F2]', href: '#' },
    { icon: FaInstagram, color: 'bg-[#E4405F]', href: '#' },
    { icon: FaTwitter, color: 'bg-[#1DA1F2]', href: '#' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-primary-cream relative overflow-hidden"
    >
      {/* ===== Floating Shapes (خلفية متحركة) ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingShapes.map((shape) => (
          <motion.div
            key={shape.id}
            className={`absolute ${shape.color} ${shape.size}`}
            style={{ left: shape.x, top: shape.y }}
            animate={{
              y: [0, -30, 0, 30, 0],
              x: [0, 30, 0, -30, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <shape.icon />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* ===== العنوان ===== */}
        <FadeIn>
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="w-20 h-20 bg-primary-gold/20 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <FaHeadset className="text-4xl text-primary-gold" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-dark mb-3">
              تواصل <span className="text-primary-gold">معنا</span>
            </h1>
            <p className="text-primary-dark/60 max-w-xl mx-auto">
              نحن هنا لمساعدتك! تواصل معنا وسنرد عليك في أقرب وقت
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* ===== معلومات التواصل ===== */}
          <div className="lg:col-span-2 space-y-6">
            <FadeIn delay={0.2}>
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-primary-gold/10">
                <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
                  <FaShieldAlt className="text-primary-gold" />
                  معلومات التواصل
                </h2>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="flex items-start gap-4 p-4 bg-primary-cream/50 rounded-2xl hover:bg-primary-cream transition-all duration-300 group cursor-pointer"
                    >
                      <div className={`w-12 h-12 rounded-full ${info.color}/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <info.icon className={`text-2xl ${info.color}`} />
                      </div>
                      <div>
                        <p className="font-bold text-primary-dark">{info.title}</p>
                        <p className="text-sm text-primary-dark/60">{info.details}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* ===== السوشيال ميديا ===== */}
            <FadeIn delay={0.4}>
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-primary-gold/10">
                <h3 className="text-lg font-bold text-primary-dark mb-4 text-center">تابعنا على</h3>
                <div className="flex justify-center gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.1, type: 'spring' }}
                      whileHover={{ scale: 1.15, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-14 h-14 ${social.color} text-white rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      <social.icon className="text-2xl" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* ===== خريطة مصغرة ===== */}
            <FadeIn delay={0.6}>
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-primary-gold/10 overflow-hidden">
                <div className="w-full h-48 bg-gradient-to-br from-primary-gold/20 to-primary-terracotta/20 rounded-2xl flex items-center justify-center relative">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <FaMapMarkerAlt className="text-5xl text-primary-gold" />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
                  <p className="absolute bottom-4 text-sm text-primary-dark/40">📍 شبرا - شارع مصر</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* ===== نموذج التواصل ===== */}
          <div className="lg:col-span-3">
            <FadeIn delay={0.3}>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-8 border border-primary-gold/10"
              >
                <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
                  <FaPaperPlane className="text-primary-gold" />
                  أرسل رسالة
                </h2>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  {/* الاسم */}
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: focusedField === 'name' ? 1.02 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <FaUser className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
                        focusedField === 'name' ? 'text-primary-gold' : 'text-primary-dark/30'
                      }`} />
                      <input
                        type="text"
                        placeholder="الاسم الكامل"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full p-4 pr-12 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 ${
                          errors.name ? 'border-red-500' : focusedField === 'name' ? 'border-primary-gold' : 'border-transparent'
                        } focus:border-primary-gold`}
                      />
                    </motion.div>
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </div>

                  {/* البريد الإلكتروني */}
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: focusedField === 'email' ? 1.02 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <FaEnvelope className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
                        focusedField === 'email' ? 'text-primary-gold' : 'text-primary-dark/30'
                      }`} />
                      <input
                        type="email"
                        placeholder="البريد الإلكتروني"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full p-4 pr-12 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 ${
                          errors.email ? 'border-red-500' : focusedField === 'email' ? 'border-primary-gold' : 'border-transparent'
                        } focus:border-primary-gold`}
                      />
                    </motion.div>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </div>

                  {/* رقم الهاتف */}
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: focusedField === 'phone' ? 1.02 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <FaPhone className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
                        focusedField === 'phone' ? 'text-primary-gold' : 'text-primary-dark/30'
                      }`} />
                      <input
                        type="tel"
                        placeholder="رقم الهاتف (اختياري)"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full p-4 pr-12 bg-primary-cream/50 border-2 border-transparent rounded-2xl outline-none transition-all duration-300 focus:border-primary-gold"
                      />
                    </motion.div>
                  </div>

                  {/* الموضوع */}
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: focusedField === 'subject' ? 1.02 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <FaGlobe className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
                        focusedField === 'subject' ? 'text-primary-gold' : 'text-primary-dark/30'
                      }`} />
                      <input
                        type="text"
                        placeholder="الموضوع"
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full p-4 pr-12 bg-primary-cream/50 border-2 border-transparent rounded-2xl outline-none transition-all duration-300 focus:border-primary-gold"
                      />
                    </motion.div>
                  </div>

                  {/* الرسالة */}
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: focusedField === 'message' ? 1.02 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <textarea
                        placeholder="اكتب رسالتك هنا..."
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        rows="5"
                        className={`w-full p-4 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 resize-none ${
                          errors.message ? 'border-red-500' : focusedField === 'message' ? 'border-primary-gold' : 'border-transparent'
                        } focus:border-primary-gold`}
                      />
                    </motion.div>
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </div>

                  {/* ===== زر الإرسال مع شريط التقدم ===== */}
                  <div className="relative">
                    {isSubmitting && (
                      <div className="absolute inset-0 bg-primary-gold/10 rounded-2xl overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          className="h-full bg-gradient-to-r from-primary-gold to-primary-terracotta rounded-2xl"
                        />
                      </div>
                    )}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting || isSubmitted}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative w-full py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 z-10 ${
                        isSubmitted 
                          ? 'bg-green-500 text-white' 
                          : isSubmitting
                          ? 'bg-primary-gold/80 text-primary-dark'
                          : 'bg-primary-gold hover:bg-primary-gold/90 text-primary-dark'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <FaSpinner className="animate-spin" />
                          جاري الإرسال... {progress}%
                        </>
                      ) : isSubmitted ? (
                        <>
                          <FaCheckDouble />
                          تم الإرسال! 🎉
                        </>
                      ) : (
                        <>
                          <FaWhatsapp className="text-xl" />
                          إرسال عبر واتساب
                        </>
                      )}
                    </motion.button>
                  </div>

                  <p className="text-xs text-center text-primary-dark/40">
                    سيتم إرسال رسالتك عبر <span className="font-bold text-primary-gold">واتساب</span>
                  </p>

                  {/* ===== رسالة نجاح منبثقة ===== */}
                  <AnimatePresence>
                    {showSuccessPopup && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 50 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                        className="fixed inset-0 flex items-center justify-center z-50 px-4"
                      >
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                          onClick={() => setShowSuccessPopup(false)}
                        />
                        
                        <motion.div
                          initial={{ scale: 0.8, y: 30 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0.8, y: 30 }}
                          className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center overflow-hidden"
                        >
                          <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-gold/10 rounded-full blur-3xl" />
                          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary-terracotta/10 rounded-full blur-3xl" />
                          
                          <div className="relative z-10">
                            <motion.div
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: 'spring', duration: 0.6 }}
                              className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                            >
                              <FaCheckDouble className="text-6xl text-green-500" />
                            </motion.div>
                            
                            <h3 className="text-2xl font-bold text-primary-dark mb-3">
                              تم إرسال رسالتك! 🎉
                            </h3>
                            
                            <p className="text-primary-dark/60 mb-6 leading-relaxed">
                              شكراً لتواصلك معنا! 
                              <br />
                              <span className="font-bold text-primary-gold">فريق ماي سفرة</span> سيتواصل معك في أقرب وقت عبر واتساب.
                            </p>
                            
                            <div className="bg-primary-cream/50 rounded-2xl p-4 mb-6">
                              <p className="text-sm text-primary-dark/40">تم إرسال رسالتك عبر</p>
                              <p className="font-bold text-primary-gold flex items-center justify-center gap-2">
                                <FaWhatsapp className="text-green-500" />
                                واتساب
                              </p>
                            </div>
                            
                            <button
                              onClick={() => setShowSuccessPopup(false)}
                              className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105"
                            >
                              رائع! 🚀
                            </button>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Contact