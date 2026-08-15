/* eslint-disable no-unused-vars */
// src/pages/Join/Join.jsx
import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaUtensils, FaStore, FaUser, FaEnvelope, FaPhone,
  FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram,
  FaCheckCircle, FaArrowRight, FaSpinner, FaTimes,
  FaHome, FaBuilding, FaUsers, FaStar, FaTruck,
  FaShieldAlt, FaHeart, FaRocket, FaCrown,
  FaLightbulb, FaHandshake, FaGlobe, FaLeaf,
  FaCamera, FaUpload, FaFile, FaTrash, FaImage,
  FaVideo, FaClock, FaDollarSign, FaTags
} from 'react-icons/fa'
import FadeIn from '../../components/animations/FadeIn'

const Join = () => {
  const formRef = useRef(null)
  
  // ===== حالة النموذج =====
  const [formData, setFormData] = useState({
    // معلومات المطبخ
    kitchenName: '',
    kitchenType: '',
    description: '',
    category: '',
    kitchenArea: '',
    seatingCapacity: '',
    // معلومات التواصل
    ownerName: '',
    email: '',
    phone: '',
    address: '',
    whatsapp: '',
    // معلومات إضافية
    experience: '',
    mealsCount: '',
    deliveryAvailable: false,
    speciality: '',
    workingHours: '',
    averagePrice: '',
    // الملفات
    logo: null,
    coverImage: null,
    menuFile: null,
    kitchenImages: [],
    foodImages: [],
    video: null
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showSuccessPopup, setShowSuccessPopup] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [errors, setErrors] = useState({})
  const [focusedField, setFocusedField] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const [previewImages, setPreviewImages] = useState([])

  // ===== بيانات التصنيفات =====
  const categories = [
    { id: 'grill', name: 'مشاوي', icon: '🥩' },
    { id: 'seafood', name: 'مأكولات بحرية', icon: '🦐' },
    { id: 'desserts', name: 'حلويات', icon: '🍰' },
    { id: 'appetizers', name: 'مقبلات', icon: '🥗' },
    { id: 'egyptian', name: 'أكلات شعبية', icon: '🍲' },
    { id: 'bakery', name: 'معجنات', icon: '🥐' },
    { id: 'international', name: 'مأكولات عالمية', icon: '🌍' },
    { id: 'healthy', name: 'أكلات صحية', icon: '🥗' },
  ]

  // ===== أنواع المطابخ =====
  const kitchenTypes = [
    { id: 'home', name: 'مطبخ منزلي', icon: FaHome },
    { id: 'cloud', name: 'مطبخ سحابي (Cloud Kitchen)', icon: FaGlobe },
    { id: 'restaurant', name: 'مطعم صغير', icon: FaStore },
    { id: 'chef', name: 'شيف مستقل', icon: FaUser },
  ]

  // ===== التحقق من صحة النموذج =====
  const validateStep = (step) => {
    const newErrors = {}
    
    if (step === 1) {
      if (!formData.kitchenName.trim()) newErrors.kitchenName = 'اسم المطبخ مطلوب'
      if (!formData.kitchenType) newErrors.kitchenType = 'نوع المطبخ مطلوب'
      if (!formData.category) newErrors.category = 'التصنيف الرئيسي مطلوب'
      if (!formData.description.trim()) newErrors.description = 'الوصف مطلوب'
    }
    
    if (step === 2) {
      if (!formData.ownerName.trim()) newErrors.ownerName = 'اسم المالك مطلوب'
      if (!formData.email.trim()) newErrors.email = 'البريد الإلكتروني مطلوب'
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'بريد إلكتروني غير صحيح'
      if (!formData.phone.trim()) newErrors.phone = 'رقم الهاتف مطلوب'
      if (!formData.address.trim()) newErrors.address = 'العنوان مطلوب'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ===== التقدم للخطوة التالية =====
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // ===== الرجوع للخطوة السابقة =====
  const prevStep = () => {
    setCurrentStep(prev => prev - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ===== معالجة التغيير =====
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  // ===== معالجة رفع الملفات =====
  const handleFileChange = (e, field) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({
        ...prev,
        [field]: file
      }))
    }
  }

  const handleMultipleImages = (e, field) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      setFormData(prev => ({
        ...prev,
        [field]: [...prev[field], ...files]
      }))
      
      // معاينة الصور
      const newPreviews = files.map(file => URL.createObjectURL(file))
      setPreviewImages(prev => [...prev, ...newPreviews])
    }
  }

  // ===== سحب وإسقاط الملفات =====
  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e, field) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = e.dataTransfer.files
    if (files && files[0]) {
      setFormData(prev => ({
        ...prev,
        [field]: files[0]
      }))
    }
  }

  // ===== حذف صورة من المعاينة =====
  const removePreviewImage = (index) => {
    setPreviewImages(prev => prev.filter((_, i) => i !== index))
    setFormData(prev => ({
      ...prev,
      kitchenImages: prev.kitchenImages.filter((_, i) => i !== index)
    }))
  }

  // ===== إرسال النموذج =====
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep(2)) return

    setIsSubmitting(true)
    
    try {
      // بناء رسالة واتساب للتواصل مع كل التفاصيل
      const whatsappMessage = `🕌 *طلب انضمام جديد - ماي سفرة*

📋 *معلومات المطبخ:*
🏷️ اسم المطبخ: ${formData.kitchenName}
📂 النوع: ${kitchenTypes.find(t => t.id === formData.kitchenType)?.name || ''}
🏷️ التصنيف: ${categories.find(c => c.id === formData.category)?.name || ''}
📝 الوصف: ${formData.description}
📍 المساحة: ${formData.kitchenArea || 'غير مدخل'}
🪑 عدد المقاعد: ${formData.seatingCapacity || 'غير مدخل'}

👤 *معلومات المالك:*
👤 الاسم: ${formData.ownerName}
📧 البريد الإلكتروني: ${formData.email}
📞 رقم الهاتف: ${formData.phone}
📍 العنوان: ${formData.address}
💬 واتساب: ${formData.whatsapp || 'غير مدخل'}

📊 *معلومات إضافية:*
⭐ الخبرة: ${formData.experience || 'غير مدخل'}
🍽️ عدد الوجبات: ${formData.mealsCount || 'غير مدخل'}
🚚 التوصيل متاح: ${formData.deliveryAvailable ? 'نعم' : 'لا'}
🎯 التخصص: ${formData.speciality || 'غير مدخل'}
⏰ ساعات العمل: ${formData.workingHours || 'غير مدخل'}
💰 متوسط السعر: ${formData.averagePrice || 'غير مدخل'}

📸 *الملفات المرفقة:*
🖼️ شعار المطبخ: ${formData.logo ? '✅ مرفق' : '❌ غير مرفق'}
🖼️ صورة الغلاف: ${formData.coverImage ? '✅ مرفقة' : '❌ غير مرفقة'}
🖼️ صور المطبخ: ${formData.kitchenImages.length > 0 ? `✅ ${formData.kitchenImages.length} صورة` : '❌ غير مرفقة'}
🖼️ صور الأكلات: ${formData.foodImages.length > 0 ? `✅ ${formData.foodImages.length} صورة` : '❌ غير مرفقة'}
📄 ملف المنيو: ${formData.menuFile ? '✅ مرفق' : '❌ غير مرفق'}
🎬 فيديو: ${formData.video ? '✅ مرفق' : '❌ غير مرفق'}

---
📅 ${new Date().toLocaleString('ar-EG')}
📍 تم الإرسال من صفحة الانضمام - ماي سفرة`

      const encodedMessage = encodeURIComponent(whatsappMessage)
      const whatsappUrl = `https://wa.me/201289438440?text=${encodedMessage}`
      
      window.open(whatsappUrl, '_blank')
      
      setIsSubmitted(true)
      setShowSuccessPopup(true)
      
      setFormData({
        kitchenName: '',
        kitchenType: '',
        description: '',
        category: '',
        kitchenArea: '',
        seatingCapacity: '',
        ownerName: '',
        email: '',
        phone: '',
        address: '',
        whatsapp: '',
        experience: '',
        mealsCount: '',
        deliveryAvailable: false,
        speciality: '',
        workingHours: '',
        averagePrice: '',
        logo: null,
        coverImage: null,
        menuFile: null,
        kitchenImages: [],
        foodImages: [],
        video: null
      })
      setPreviewImages([])
      
      setTimeout(() => {
        setShowSuccessPopup(false)
        setIsSubmitted(false)
        setCurrentStep(1)
      }, 5000)
      
    } catch (error) {
      console.error('Error:', error)
      alert('حدث خطأ. حاول مرة أخرى.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // ===== عرض الخطوات =====
  const renderStep = () => {
    switch(currentStep) {
      case 1: return renderStepOne()
      case 2: return renderStepTwo()
      case 3: return renderStepThree()
      default: return null
    }
  }

  // ===== الخطوة الأولى: معلومات المطبخ =====
  const renderStepOne = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-primary-dark">معلومات المطبخ</h3>
      
      <div className="relative">
        <motion.div
          animate={{ scale: focusedField === 'kitchenName' ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <FaStore className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'kitchenName' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="text"
            name="kitchenName"
            placeholder="اسم المطبخ"
            value={formData.kitchenName}
            onChange={handleChange}
            onFocus={() => setFocusedField('kitchenName')}
            onBlur={() => setFocusedField(null)}
            className={`w-full p-4 pr-12 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 ${
              errors.kitchenName ? 'border-red-500' : 'border-transparent focus:border-primary-gold'
            }`}
          />
        </motion.div>
        {errors.kitchenName && (
          <p className="text-red-500 text-sm mt-1">{errors.kitchenName}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-primary-dark block mb-3">نوع المطبخ</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {kitchenTypes.map((type) => (
            <motion.div
              key={type.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                formData.kitchenType === type.id
                  ? 'border-primary-gold bg-primary-gold/10'
                  : 'border-transparent bg-primary-cream/50 hover:border-primary-gold/30'
              }`}
              onClick={() => {
                setFormData(prev => ({ ...prev, kitchenType: type.id }))
                setErrors(prev => ({ ...prev, kitchenType: '' }))
              }}
            >
              <type.icon className={`text-2xl mx-auto mb-2 ${
                formData.kitchenType === type.id ? 'text-primary-gold' : 'text-primary-dark/40'
              }`} />
              <p className={`text-sm font-medium text-center ${
                formData.kitchenType === type.id ? 'text-primary-dark' : 'text-primary-dark/60'
              }`}>{type.name}</p>
            </motion.div>
          ))}
        </div>
        {errors.kitchenType && (
          <p className="text-red-500 text-sm mt-1">{errors.kitchenType}</p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-primary-dark block mb-3">التصنيف الرئيسي</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                formData.category === cat.id
                  ? 'border-primary-gold bg-primary-gold/10'
                  : 'border-transparent bg-primary-cream/50 hover:border-primary-gold/30'
              }`}
              onClick={() => {
                setFormData(prev => ({ ...prev, category: cat.id }))
                setErrors(prev => ({ ...prev, category: '' }))
              }}
            >
              <span className="text-2xl block text-center mb-2">{cat.icon}</span>
              <p className={`text-sm font-medium text-center ${
                formData.category === cat.id ? 'text-primary-dark' : 'text-primary-dark/60'
              }`}>{cat.name}</p>
            </motion.div>
          ))}
        </div>
        {errors.category && (
          <p className="text-red-500 text-sm mt-1">{errors.category}</p>
        )}
      </div>


      <div className="relative">
        <motion.div
          animate={{ scale: focusedField === 'description' ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <textarea
            name="description"
            placeholder="اكتب وصفاً عن مطبخك... (ماذا تقدم، ما هي مميزاتك)"
            value={formData.description}
            onChange={handleChange}
            onFocus={() => setFocusedField('description')}
            onBlur={() => setFocusedField(null)}
            rows="4"
            className={`w-full p-4 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 resize-none ${
              errors.description ? 'border-red-500' : 'border-transparent focus:border-primary-gold'
            }`}
          />
        </motion.div>
        {errors.description && (
          <p className="text-red-500 text-sm mt-1">{errors.description}</p>
        )}
      </div>

      <button
        onClick={nextStep}
        className="w-full bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2"
      >
        التالي
        <FaArrowRight />
      </button>
    </div>
  )

  // ===== الخطوة الثانية: معلومات التواصل =====
  const renderStepTwo = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-primary-dark">معلومات التواصل</h3>

      <div className="relative">
        <motion.div
          animate={{ scale: focusedField === 'ownerName' ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <FaUser className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'ownerName' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="text"
            name="ownerName"
            placeholder="اسم المالك"
            value={formData.ownerName}
            onChange={handleChange}
            onFocus={() => setFocusedField('ownerName')}
            onBlur={() => setFocusedField(null)}
            className={`w-full p-4 pr-12 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 ${
              errors.ownerName ? 'border-red-500' : 'border-transparent focus:border-primary-gold'
            }`}
          />
        </motion.div>
        {errors.ownerName && (
          <p className="text-red-500 text-sm mt-1">{errors.ownerName}</p>
        )}
      </div>

      <div className="relative">
        <motion.div
          animate={{ scale: focusedField === 'email' ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <FaEnvelope className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'email' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="email"
            name="email"
            placeholder="البريد الإلكتروني"
            value={formData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className={`w-full p-4 pr-12 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 ${
              errors.email ? 'border-red-500' : 'border-transparent focus:border-primary-gold'
            }`}
          />
        </motion.div>
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      <div className="relative">
        <motion.div
          animate={{ scale: focusedField === 'phone' ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <FaPhone className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'phone' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="tel"
            name="phone"
            placeholder="رقم الهاتف"
            value={formData.phone}
            onChange={handleChange}
            onFocus={() => setFocusedField('phone')}
            onBlur={() => setFocusedField(null)}
            className={`w-full p-4 pr-12 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 ${
              errors.phone ? 'border-red-500' : 'border-transparent focus:border-primary-gold'
            }`}
          />
        </motion.div>
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
        )}
      </div>

      <div className="relative">
        <motion.div
          animate={{ scale: focusedField === 'address' ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <FaMapMarkerAlt className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'address' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="text"
            name="address"
            placeholder="العنوان"
            value={formData.address}
            onChange={handleChange}
            onFocus={() => setFocusedField('address')}
            onBlur={() => setFocusedField(null)}
            className={`w-full p-4 pr-12 bg-primary-cream/50 border-2 rounded-2xl outline-none transition-all duration-300 ${
              errors.address ? 'border-red-500' : 'border-transparent focus:border-primary-gold'
            }`}
          />
        </motion.div>
        {errors.address && (
          <p className="text-red-500 text-sm mt-1">{errors.address}</p>
        )}
      </div>

      <div className="relative">
        <motion.div
          animate={{ scale: focusedField === 'whatsapp' ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <FaWhatsapp className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'whatsapp' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="tel"
            name="whatsapp"
            placeholder="رقم واتساب (اختياري)"
            value={formData.whatsapp}
            onChange={handleChange}
            onFocus={() => setFocusedField('whatsapp')}
            onBlur={() => setFocusedField(null)}
            className="w-full p-4 pr-12 bg-primary-cream/50 border-2 border-transparent rounded-2xl outline-none transition-all duration-300 focus:border-primary-gold"
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <FaClock className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'workingHours' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="text"
            name="workingHours"
            placeholder="ساعات العمل (مثل: 9ص - 12م)"
            value={formData.workingHours}
            onChange={handleChange}
            onFocus={() => setFocusedField('workingHours')}
            onBlur={() => setFocusedField(null)}
            className="w-full p-4 pr-12 bg-primary-cream/50 border-2 border-transparent rounded-2xl outline-none transition-all duration-300 focus:border-primary-gold"
          />
        </div>

        <div className="relative">
          <FaDollarSign className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'averagePrice' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="text"
            name="averagePrice"
            placeholder="متوسط سعر الوجبة"
            value={formData.averagePrice}
            onChange={handleChange}
            onFocus={() => setFocusedField('averagePrice')}
            onBlur={() => setFocusedField(null)}
            className="w-full p-4 pr-12 bg-primary-cream/50 border-2 border-transparent rounded-2xl outline-none transition-all duration-300 focus:border-primary-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <FaStar className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'experience' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="text"
            name="experience"
            placeholder="سنوات الخبرة"
            value={formData.experience}
            onChange={handleChange}
            onFocus={() => setFocusedField('experience')}
            onBlur={() => setFocusedField(null)}
            className="w-full p-4 pr-12 bg-primary-cream/50 border-2 border-transparent rounded-2xl outline-none transition-all duration-300 focus:border-primary-gold"
          />
        </div>

        <div className="relative">
          <FaUtensils className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'mealsCount' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="text"
            name="mealsCount"
            placeholder="عدد الوجبات المقدمة"
            value={formData.mealsCount}
            onChange={handleChange}
            onFocus={() => setFocusedField('mealsCount')}
            onBlur={() => setFocusedField(null)}
            className="w-full p-4 pr-12 bg-primary-cream/50 border-2 border-transparent rounded-2xl outline-none transition-all duration-300 focus:border-primary-gold"
          />
        </div>
      </div>

      <div className="relative">
        <motion.div
          animate={{ scale: focusedField === 'speciality' ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <FaHeart className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
            focusedField === 'speciality' ? 'text-primary-gold' : 'text-primary-dark/30'
          }`} />
          <input
            type="text"
            name="speciality"
            placeholder="التخصص (مثل: مشاوي، حلويات شرقية...)"
            value={formData.speciality}
            onChange={handleChange}
            onFocus={() => setFocusedField('speciality')}
            onBlur={() => setFocusedField(null)}
            className="w-full p-4 pr-12 bg-primary-cream/50 border-2 border-transparent rounded-2xl outline-none transition-all duration-300 focus:border-primary-gold"
          />
        </motion.div>
      </div>

      <div className="flex items-center gap-3 p-4 bg-primary-cream/50 rounded-2xl">
        <input
          type="checkbox"
          name="deliveryAvailable"
          checked={formData.deliveryAvailable}
          onChange={handleChange}
          className="w-5 h-5 accent-primary-gold"
        />
        <label className="text-primary-dark font-medium">خدمة التوصيل متاحة</label>
      </div>

      <div className="flex gap-4">
        <button
          onClick={prevStep}
          className="flex-1 bg-primary-cream hover:bg-primary-cream/70 text-primary-dark font-bold py-4 rounded-2xl transition-all duration-300"
        >
          رجوع
        </button>
        <button
          onClick={nextStep}
          className="flex-1 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2"
        >
          التالي
          <FaArrowRight />
        </button>
      </div>
    </div>
  )

  // ===== الخطوة الثالثة: الصور والملفات =====
  const renderStepThree = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-primary-dark">الصور والملفات</h3>
      <p className="text-primary-dark/60 text-sm">أضف صوراً تعكس هوية مطبخك وأكلاتك</p>

      {/* شعار المطبخ */}
      <div>
        <label className="text-sm font-medium text-primary-dark block mb-2">شعار المطبخ</label>
        <div className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
          dragActive ? 'border-primary-gold bg-primary-gold/10' : 'border-primary-gold/30 bg-primary-cream/30'
        }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={(e) => handleDrop(e, 'logo')}
        >
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFileChange(e, 'logo')}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <FaCamera className="text-3xl text-primary-dark/30 mx-auto mb-2" />
          <p className="text-primary-dark/60 text-sm">اضغط لرفع الشعار أو اسحب الصورة هنا</p>
          {formData.logo && (
            <p className="text-green-500 text-sm mt-2">✅ {formData.logo.name}</p>
          )}
        </div>
      </div>

      {/* صورة الغلاف */}
      <div>
        <label className="text-sm font-medium text-primary-dark block mb-2">صورة الغلاف</label>
        <div className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
          dragActive ? 'border-primary-gold bg-primary-gold/10' : 'border-primary-gold/30 bg-primary-cream/30'
        }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={(e) => handleDrop(e, 'coverImage')}
        >
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFileChange(e, 'coverImage')}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <FaImage className="text-3xl text-primary-dark/30 mx-auto mb-2" />
          <p className="text-primary-dark/60 text-sm">اضغط لرفع صورة الغلاف أو اسحب الصورة هنا</p>
          {formData.coverImage && (
            <p className="text-green-500 text-sm mt-2">✅ {formData.coverImage.name}</p>
          )}
        </div>
      </div>

      {/* صور المطبخ */}
      <div>
        <label className="text-sm font-medium text-primary-dark block mb-2">صور المطبخ (اختياري)</label>
        <div className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
          dragActive ? 'border-primary-gold bg-primary-gold/10' : 'border-primary-gold/30 bg-primary-cream/30'
        }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
        >
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleMultipleImages(e, 'kitchenImages')}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <FaImage className="text-3xl text-primary-dark/30 mx-auto mb-2" />
          <p className="text-primary-dark/60 text-sm">اختر صور متعددة للمطبخ</p>
          {formData.kitchenImages.length > 0 && (
            <p className="text-green-500 text-sm mt-2">✅ {formData.kitchenImages.length} صورة</p>
          )}
        </div>
      </div>

      {/* صور الأكلات */}
      <div>
        <label className="text-sm font-medium text-primary-dark block mb-2">صور الأكلات (اختياري)</label>
        <div className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
          dragActive ? 'border-primary-gold bg-primary-gold/10' : 'border-primary-gold/30 bg-primary-cream/30'
        }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
        >
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleMultipleImages(e, 'foodImages')}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <FaUtensils className="text-3xl text-primary-dark/30 mx-auto mb-2" />
          <p className="text-primary-dark/60 text-sm">اختر صور متعددة للأكلات</p>
          {formData.foodImages.length > 0 && (
            <p className="text-green-500 text-sm mt-2">✅ {formData.foodImages.length} صورة</p>
          )}
        </div>
      </div>

      {/* فيديو */}
      <div>
        <label className="text-sm font-medium text-primary-dark block mb-2">فيديو تعريفي (اختياري)</label>
        <div className="relative border-2 border-dashed rounded-2xl p-6 text-center border-primary-gold/30 bg-primary-cream/30">
          <input
            type="file"
            accept="video/*"
            onChange={(e) => handleFileChange(e, 'video')}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <FaVideo className="text-3xl text-primary-dark/30 mx-auto mb-2" />
          <p className="text-primary-dark/60 text-sm">اضغط لرفع فيديو تعريفي</p>
          {formData.video && (
            <p className="text-green-500 text-sm mt-2">✅ {formData.video.name}</p>
          )}
        </div>
      </div>

      {/* ملف المنيو */}
      <div>
        <label className="text-sm font-medium text-primary-dark block mb-2">ملف المنيو (PDF)</label>
        <div className="relative border-2 border-dashed rounded-2xl p-6 text-center border-primary-gold/30 bg-primary-cream/30">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFileChange(e, 'menuFile')}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <FaFile className="text-3xl text-primary-dark/30 mx-auto mb-2" />
          <p className="text-primary-dark/60 text-sm">ارفع ملف المنيو (PDF)</p>
          {formData.menuFile && (
            <p className="text-green-500 text-sm mt-2">✅ {formData.menuFile.name}</p>
          )}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={prevStep}
          className="flex-1 bg-primary-cream hover:bg-primary-cream/70 text-primary-dark font-bold py-4 rounded-2xl transition-all duration-300"
        >
          رجوع
        </button>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-1 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <FaSpinner className="animate-spin" />
              جاري الإرسال...
            </>
          ) : (
            <>
              تقديم الطلب
              <FaArrowRight />
            </>
          )}
        </button>
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-primary-cream py-12 px-4"
    >
      <div className="container mx-auto max-w-3xl">
        <FadeIn>
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="w-20 h-20 bg-primary-gold/20 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <FaRocket className="text-4xl text-primary-gold" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-dark mb-3">
              انضم <span className="text-primary-gold">إلينا</span>
            </h1>
            <p className="text-primary-dark/60 max-w-xl mx-auto">
              ابدأ مشروعك مع ماي سفرة وشارك حبك للطبخ مع العالم
            </p>
          </div>
        </FadeIn>

        {/* شريط التقدم */}
        <div className="flex items-center justify-between mb-8 px-4">
          <div className="flex-1 flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
              currentStep >= 1 ? 'bg-primary-gold text-primary-dark' : 'bg-gray-200 text-gray-500'
            }`}>
              1
            </div>
            <div className={`flex-1 h-1 mx-2 ${
              currentStep >= 2 ? 'bg-primary-gold' : 'bg-gray-200'
            }`} />
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
              currentStep >= 2 ? 'bg-primary-gold text-primary-dark' : 'bg-gray-200 text-gray-500'
            }`}>
              2
            </div>
            <div className={`flex-1 h-1 mx-2 ${
              currentStep >= 3 ? 'bg-primary-gold' : 'bg-gray-200'
            }`} />
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
              currentStep >= 3 ? 'bg-primary-gold text-primary-dark' : 'bg-gray-200 text-gray-500'
            }`}>
              3
            </div>
          </div>
        </div>

        {/* الكارد */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border border-primary-gold/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* مميزات الانضمام */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { icon: FaUsers, label: 'وصول لألاف العملاء', color: 'from-blue-500 to-blue-600' },
            { icon: FaTruck, label: 'خدمة توصيل متكاملة', color: 'from-green-500 to-green-600' },
            { icon: FaShieldAlt, label: 'دعم وضمان جودة', color: 'from-purple-500 to-purple-600' },
            { icon: FaHeart, label: 'مجتمع طهاة مميز', color: 'from-red-500 to-red-600' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${item.color} rounded-2xl p-4 text-white text-center shadow-lg`}
            >
              <item.icon className="text-2xl mx-auto mb-2" />
              <p className="text-xs font-bold">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* رسالة نجاح */}
        <AnimatePresence>
          {showSuccessPopup && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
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
                    <FaCheckCircle className="text-6xl text-green-500" />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-primary-dark mb-3">
                    تم استلام طلبك! 🎉
                  </h3>
                  
                  <p className="text-primary-dark/60 mb-6 leading-relaxed">
                    شكراً لاهتمامك بالانضمام إلى <span className="font-bold text-primary-gold">ماي سفرة</span>!
                    <br />
                    سنتواصل معك في أقرب وقت لتأكيد طلبك.
                  </p>
                  
                  <div className="bg-primary-cream/50 rounded-2xl p-4 mb-6">
                    <p className="text-sm text-primary-dark/40">تم إرسال طلبك عبر</p>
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
      </div>
    </motion.div>
  )
}

export default Join