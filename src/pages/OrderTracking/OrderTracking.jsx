/* eslint-disable no-unused-vars */
// src/pages/OrderTracking/OrderTracking.jsx
import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaCheckCircle, FaClock, FaTruck, FaBox, 
  FaArrowLeft, FaWhatsapp, FaPhone, FaMapMarkerAlt,
  FaUser, FaShoppingBag, FaMoneyBillWave, FaCalendarAlt,
  FaSpinner, FaCheckDouble, FaHourglassHalf, FaRocket
} from 'react-icons/fa'
import FadeIn from '../../components/animations/FadeIn'

const OrderTracking = () => {
  const { orderId } = useParams()
  
  // ===== حالة الطلب =====
  const [currentStep, setCurrentStep] = useState(1)
  const [isAnimating, setIsAnimating] = useState(false)
  const [orderData, setOrderData] = useState({
    id: orderId || 'SOFRA-123456',
    date: '2024-08-04 14:30',
    status: 'processing',
    items: [
      { name: 'مكرونة بشاميل', quantity: 2, price: 120 },
      { name: 'شاورما', quantity: 1, price: 60 }
    ],
    total: 300,
    customer: {
      name: 'أحمد محمد',
      phone: '01012345678',
      address: 'شبرا - شارع مصر - بجوار المدرسة'
    },
    delivery: {
      estimated: '30-45 دقيقة',
      driver: 'محمد علي',
      driverPhone: '01098765432'
    }
  })

  // ===== خطوات الطلب =====
  const steps = [
    { id: 0, label: 'تم الاستلام', icon: FaBox, color: 'text-primary-gold' },
    { id: 1, label: 'جاري التحضير', icon: FaClock, color: 'text-primary-gold' },
    { id: 2, label: 'في الطريق', icon: FaTruck, color: 'text-primary-gold' },
    { id: 3, label: 'تم التوصيل', icon: FaCheckCircle, color: 'text-primary-gold' }
  ]

  // ===== محاكاة تحديث الحالة =====
  useEffect(() => {
    const interval = setInterval(() => {
      if (currentStep < 3) {
        setIsAnimating(true)
        setTimeout(() => {
          setCurrentStep(prev => prev + 1)
          setIsAnimating(false)
        }, 500)
      }
    }, 8000)

    return () => clearInterval(interval)
  }, [currentStep])

  // ===== حساب التقدم =====
  const progress = (currentStep / 3) * 100

  // ===== رسالة حسب الحالة =====
  const getStatusMessage = () => {
    switch(currentStep) {
      case 0:
        return 'تم استلام طلبك بنجاح! جاري تجهيزه.'
      case 1:
        return 'جاري تحضير طلبك في المطبخ.'
      case 2:
        return 'طلبك في الطريق إليك!'
      case 3:
        return 'تم توصيل طلبك! نتمنى أن يعجبك.'
      default:
        return ''
    }
  }

  // ===== أيقونة الحالة =====
  const getStatusIcon = () => {
    switch(currentStep) {
      case 0: return <FaBox className="text-4xl" />
      case 1: return <FaClock className="text-4xl" />
      case 2: return <FaTruck className="text-4xl" />
      case 3: return <FaCheckCircle className="text-4xl" />
      default: return <FaBox className="text-4xl" />
    }
  }

  // ===== لون الحالة =====
  const getStatusColor = () => {
    switch(currentStep) {
      case 0: return 'bg-primary-gold'
      case 1: return 'bg-primary-gold'
      case 2: return 'bg-primary-gold'
      case 3: return 'bg-green-500'
      default: return 'bg-primary-gold'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto p-4 space-y-8"
    >
      {/* ===== زر العودة ===== */}
      <Link to="/" className="inline-flex items-center gap-2 text-primary-dark hover:text-primary-green transition-colors font-medium">
        <FaArrowLeft />
        العودة للرئيسية
      </Link>

      {/* ===== العنوان ===== */}
      <FadeIn>
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-dark flex items-center justify-center gap-3">
            <FaTruck className="text-primary-gold" />
            تتبع طلبك
          </h1>
          <p className="text-primary-dark/60 mt-2">تابع حالة طلبك في الوقت الفعلي</p>
        </div>
      </FadeIn>

      {/* ===== رقم الطلب ===== */}
      <FadeIn delay={0.2}>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-gold/10 flex items-center justify-center">
              <FaShoppingBag className="text-2xl text-primary-gold" />
            </div>
            <div>
              <p className="text-sm text-primary-dark/60">رقم الطلب</p>
              <p className="text-xl font-bold text-primary-dark">{orderData.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-primary-dark/60">تاريخ الطلب</p>
              <p className="text-sm font-medium text-primary-dark">{orderData.date}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary-gold/10 flex items-center justify-center">
              <FaCalendarAlt className="text-primary-gold" />
            </div>
          </div>
        </div>
      </FadeIn>

      {/* ===== شريط التقدم ===== */}
      <FadeIn delay={0.4}>
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* الحالة الحالية */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{
                  scale: isAnimating ? [1, 1.2, 1] : 1,
                  rotate: isAnimating ? [0, 360, 0] : 0
                }}
                transition={{ duration: 0.6 }}
                className={`w-14 h-14 rounded-full ${getStatusColor()} text-white flex items-center justify-center shadow-lg`}
              >
                {getStatusIcon()}
              </motion.div>
              <div>
                <h3 className="text-xl font-bold text-primary-dark">
                  {steps[currentStep].label}
                </h3>
                <p className="text-sm text-primary-dark/60">{getStatusMessage()}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold text-primary-gold">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          {/* شريط التقدم */}
          <div className="relative w-full h-3 bg-primary-cream rounded-full overflow-hidden mb-12">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="absolute h-full bg-gradient-to-r from-primary-gold to-primary-terracotta rounded-full"
            />
            {/* نقطة متحركة */}
            <motion.div
              animate={{ x: `calc(${progress}% - 12px)` }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-2 border-primary-gold rounded-full shadow-lg"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-full h-full bg-primary-gold rounded-full opacity-30"
              />
            </motion.div>
          </div>

          {/* الخطوات */}
          <div className="grid grid-cols-4 gap-2 relative">
            {steps.map((step, index) => {
              const isActive = index <= currentStep
              const isCurrent = index === currentStep

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center relative"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive 
                        ? 'bg-primary-gold text-white shadow-lg' 
                        : 'bg-primary-cream text-primary-dark/30'
                    } ${isCurrent ? 'ring-4 ring-primary-gold/30 animate-pulse' : ''}`}
                  >
                    <step.icon size={20} />
                  </motion.div>
                  <p className={`text-xs font-medium mt-2 transition-colors duration-300 ${
                    isActive ? 'text-primary-dark' : 'text-primary-dark/30'
                  }`}>
                    {step.label}
                  </p>
                  {isCurrent && (
                    <motion.div
                      layoutId="activeDot"
                      className="w-2 h-2 bg-primary-gold rounded-full mx-auto mt-1"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </FadeIn>

      {/* ===== تفاصيل الطلب ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FadeIn delay={0.6}>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-primary-dark mb-4 flex items-center gap-2">
              <FaShoppingBag className="text-primary-gold" />
              تفاصيل الطلب
            </h3>
            <div className="space-y-3">
              {orderData.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex justify-between items-center py-2 border-b border-primary-cream last:border-0"
                >
                  <div>
                    <p className="font-medium text-primary-dark">{item.name}</p>
                    <p className="text-sm text-primary-dark/60">الكمية: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-primary-terracotta">{item.price * item.quantity} ج</p>
                </motion.div>
              ))}
              <div className="flex justify-between items-center pt-3 border-t-2 border-primary-gold/20">
                <span className="font-bold text-primary-dark">الإجمالي</span>
                <span className="text-xl font-bold text-primary-terracotta">{orderData.total} ج</span>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.8}>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-primary-dark mb-4 flex items-center gap-2">
              <FaUser className="text-primary-gold" />
              معلومات العميل
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaUser className="text-primary-gold mt-1" />
                <div>
                  <p className="text-sm text-primary-dark/60">الاسم</p>
                  <p className="font-medium text-primary-dark">{orderData.customer.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaPhone className="text-primary-gold mt-1" />
                <div>
                  <p className="text-sm text-primary-dark/60">رقم الهاتف</p>
                  <p className="font-medium text-primary-dark">{orderData.customer.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-terracotta mt-1" />
                <div>
                  <p className="text-sm text-primary-dark/60">عنوان التوصيل</p>
                  <p className="font-medium text-primary-dark">{orderData.customer.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaMoneyBillWave className="text-primary-gold mt-1" />
                <div>
                  <p className="text-sm text-primary-dark/60">طريقة الدفع</p>
                  <p className="font-medium text-primary-dark">دفع عند الاستلام</p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* ===== معلومات التوصيل ===== */}
      {currentStep >= 2 && (
        <FadeIn delay={1}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary-cream to-primary-gold/10 rounded-2xl shadow-lg p-6 border-2 border-primary-gold/20"
          >
            <h3 className="text-xl font-bold text-primary-dark mb-4 flex items-center gap-2">
              <FaTruck className="text-primary-gold" />
              معلومات التوصيل
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-primary-dark/60">المندوب</p>
                <p className="font-medium text-primary-dark">{orderData.delivery.driver}</p>
                <p className="text-sm text-primary-dark/60 flex items-center gap-1 mt-1">
                  <FaPhone className="text-primary-gold" size={12} />
                  {orderData.delivery.driverPhone}
                </p>
              </div>
              <div>
                <p className="text-sm text-primary-dark/60">الوقت المتوقع</p>
                <p className="font-medium text-primary-dark flex items-center gap-2">
                  <FaClock className="text-primary-gold" />
                  {orderData.delivery.estimated}
                </p>
              </div>
            </div>
          </motion.div>
        </FadeIn>
      )}

      {/* ===== أزرار التواصل ===== */}
      <FadeIn delay={1.2}>
        <div className="flex flex-wrap gap-4 justify-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={`https://wa.me/${orderData.customer.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <FaWhatsapp size={20} />
            تواصل عبر واتساب
          </motion.a>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <FaPhone size={20} />
            طلب مساعدة
          </motion.button>
        </div>
      </FadeIn>

      {/* ===== تنبيه تحديث الحالة ===== */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-4 right-4 bg-primary-dark text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3"
          >
            <FaSpinner className="animate-spin" />
            <span>جاري تحديث حالة الطلب...</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== حالة مكتملة ===== */}
      {currentStep === 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 10, -10, 10, 0]
            }}
            transition={{ duration: 1 }}
            className="text-6xl mb-4"
          >
            🎉
          </motion.div>
          <h3 className="text-2xl font-bold text-primary-dark">تم توصيل طلبك بنجاح!</h3>
          <p className="text-primary-dark/60 mt-2">نتمنى أن يكون طلبك على ذوقك</p>
        </motion.div>
      )}
    </motion.div>
  )
}

export default OrderTracking