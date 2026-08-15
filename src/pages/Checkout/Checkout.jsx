/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/set-state-in-effect */
// src/pages/Checkout/Checkout.jsx
import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaArrowLeft, FaCheckCircle, FaMapMarkerAlt, 
  FaPhone, FaCreditCard, FaShieldAlt, FaClock,
  FaLock, FaUserCheck, FaMobile, FaWhatsapp,
  FaInfoCircle, FaExclamationTriangle, FaCopy,
  FaTimes, FaSpinner
} from 'react-icons/fa'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../hooks/useAuth'
import { sendOTPWhatsApp } from '../../services/whatsappService'

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  
  // ===== حالات الصفحة =====
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState(false)
  
  // ===== بيانات العميل =====
  const [customerData, setCustomerData] = useState({
    fullName: user?.displayName || '',
    phone: user?.phoneNumber || '',
    altPhone: '',
    address: '',
    landmark: '',
    location: ''
  })
  
  // ===== رقم الطلب =====
  const [orderNumber, setOrderNumber] = useState('')
  
  // ===== حالة الـ OTP =====
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [otpError, setOtpError] = useState('')
  const [otpTimer, setOtpTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)
  const [otpReference, setOtpReference] = useState(null)
  
  // ===== حالة الـ Location =====
  const [locationShared, setLocationShared] = useState(false)
  const [locationError, setLocationError] = useState('')
  const [locationData, setLocationData] = useState(null)
  
  // ===== حالة الدفع =====
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [depositPaid, setDepositPaid] = useState(false)
  
  // ===== حالة الموافقة =====
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  // ===== حساب الدفعة المقدمة (derived state) =====
  const isDepositRequired = totalPrice > 1000
  const depositAmount = Math.round(totalPrice * 0.1)

  // ===== توليد رقم الطلب =====
  const generateOrderNumber = () => {
    const timestamp = Date.now().toString().slice(-6)
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    setOrderNumber(`SOFRA-${timestamp}-${random}`)
  }

  // ===== OTP Timer =====
  useEffect(() => {
    let timer
    if (otpSent && otpTimer > 0) {
      timer = setInterval(() => {
        setOtpTimer(prev => prev - 1)
      }, 1000)
    }
    return () => {
      if (timer) clearInterval(timer)
    }
  }, [otpSent, otpTimer])

  useEffect(() => {
    if (otpTimer === 0 && otpSent) {
      setCanResend(true)
    }
  }, [otpTimer, otpSent])

  // ===== مشاركة الموقع =====
  const shareLocation = () => {
    setIsLoading(true)
    setLocationError('')
    
    if (!navigator.geolocation) {
      setLocationError('المتصفح لا يدعم مشاركة الموقع')
      setIsLoading(false)
      return
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationData({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })
        setLocationShared(true)
        setIsLoading(false)
      },
      (error) => {
        console.error('Location error:', error)
        setLocationError('يرجى تمكين مشاركة الموقع لإتمام الطلب')
        setIsLoading(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  // ===== إرسال OTP عبر WhatsApp =====
  const sendOTP = async () => {
    if (!customerData.phone || customerData.phone.length < 10) {
      setOtpError('يرجى إدخال رقم هاتف صحيح')
      return
    }
    
    setIsLoading(true)
    setOtpError('')
    
    try {
      // توليد OTP عشوائي
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString()
      
      // ✅ إرسال OTP عبر WhatsApp API
      const result = await sendOTPWhatsApp(customerData.phone, generatedOtp)
      
      if (result.success) {
        setOtpSent(true)
        setOtpTimer(60)
        setCanResend(false)
        setOtpReference(generatedOtp)
        
        // حفظ OTP في session للتجربة
        sessionStorage.setItem('checkout_otp', generatedOtp)
        sessionStorage.setItem('checkout_phone', customerData.phone)
        
        console.log(`📱 WhatsApp OTP sent to ${customerData.phone}: ${generatedOtp}`)
      } else {
        setOtpError('فشل إرسال الكود. حاول مرة أخرى.')
      }
    } catch (error) {
      console.error('Send OTP error:', error)
      setOtpError('حدث خطأ أثناء إرسال الكود')
    }
    
    setIsLoading(false)
  }

  // ===== إرسال OTP عبر WhatsApp (محاكاة للتجربة) =====
  const sendOTPSimulation = () => {
    if (!customerData.phone || customerData.phone.length < 10) {
      setOtpError('يرجى إدخال رقم هاتف صحيح')
      return
    }
    
    setIsLoading(true)
    setOtpError('')
    
    setTimeout(() => {
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString()
      console.log(`📱 [SIMULATION] WhatsApp OTP for ${customerData.phone}: ${generatedOtp}`)
      
      // ✅ عرض الكود للمستخدم في تنبيه
      alert(`📱 كود التحقق الخاص بك هو: ${generatedOtp}\n(تم إرساله عبر WhatsApp للتجربة)`)

      setOtpSent(true)
      setOtpTimer(60)
      setCanResend(false)
      setOtpReference(generatedOtp)
      
      sessionStorage.setItem('checkout_otp', generatedOtp)
      sessionStorage.setItem('checkout_phone', customerData.phone)
      setIsLoading(false)
    }, 1500)
  }

  // ===== التحقق من OTP =====
  const verifyOTP = () => {
    setIsLoading(true)
    setOtpError('')
    
    const savedOtp = sessionStorage.getItem('checkout_otp')
    const savedPhone = sessionStorage.getItem('checkout_phone')
    
    setTimeout(() => {
      if (otp === savedOtp && customerData.phone === savedPhone) {
        setOtpVerified(true)
        setIsLoading(false)
        setStep(2)
      } else {
        setOtpError('رمز التحقق غير صحيح')
        setIsLoading(false)
      }
    }, 1000)
  }

  // ===== إعادة إرسال OTP =====
  const resendOTP = () => {
    if (!canResend) return
    setOtpTimer(60)
    setCanResend(false)
    setOtp('')
    setOtpError('')
    sendOTPSimulation()
  }

  // ===== معالجة الدفع =====
  const handlePayment = () => {
    setIsLoading(true)
    
    setTimeout(() => {
      if (isDepositRequired && !depositPaid) {
        setDepositPaid(true)
      }
      
      generateOrderNumber()
      setOrderConfirmed(true)
      setStep(3)
      setIsLoading(false)
      
      setTimeout(() => {
        clearCart()
      }, 2000)
    }, 2000)
  }

  // ===== تأكيد الطلب النهائي =====
  const confirmOrder = () => {
    if (!agreedToTerms) {
      alert('يرجى الموافقة على الشروط والأحكام')
      return
    }
    handlePayment()
  }

  // ===== نسخ رقم الهاتف =====
  const copyPhone = () => {
    navigator.clipboard.writeText(customerData.phone)
    alert('تم نسخ رقم الهاتف')
  }

  // ===== لو السلة فاضية =====
  if (cart.length === 0 && !orderConfirmed) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-primary-dark">سلة فارغة</h2>
        <p className="text-primary-dark/60 mt-2">أضف منتجات أولاً</p>
        <Link to="/kitchens" className="inline-block mt-4 bg-primary-green text-white px-6 py-2 rounded-xl">
          تصفح المطابخ
        </Link>
      </div>
    )
  }

  const canProceedToPayment = otpVerified && locationShared

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto p-4"
    >
      {/* ===== شريط التقدم ===== */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            step >= 1 ? 'bg-primary-gold text-primary-dark' : 'bg-gray-200 text-gray-500'
          }`}>
            1
          </div>
          <span className={`text-sm ${step >= 1 ? 'text-primary-dark' : 'text-gray-400'}`}>
            تحقق
          </span>
        </div>
        <div className={`flex-1 h-0.5 mx-2 ${step >= 2 ? 'bg-primary-gold' : 'bg-gray-200'}`} />
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            step >= 2 ? 'bg-primary-gold text-primary-dark' : 'bg-gray-200 text-gray-500'
          }`}>
            2
          </div>
          <span className={`text-sm ${step >= 2 ? 'text-primary-dark' : 'text-gray-400'}`}>
            دفع
          </span>
        </div>
        <div className={`flex-1 h-0.5 mx-2 ${step >= 3 ? 'bg-primary-gold' : 'bg-gray-200'}`} />
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            step >= 3 ? 'bg-primary-gold text-primary-dark' : 'bg-gray-200 text-gray-500'
          }`}>
            3
          </div>
          <span className={`text-sm ${step >= 3 ? 'text-primary-dark' : 'text-gray-400'}`}>
            تأكيد
          </span>
        </div>
      </div>

      {/* ===== الصفحة 1: التحقق ===== */}
      {step === 1 && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
              <FaUserCheck className="text-primary-gold" />
              تحقق من هويتك
            </h2>
            
            {/* مشاركة الموقع */}
            <div className="bg-white rounded-2xl shadow-lg p-4 border-2 border-primary-gold/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className={`text-xl ${locationShared ? 'text-green-500' : 'text-primary-dark/40'}`} />
                  <span className="font-medium text-primary-dark">مشاركة الموقع</span>
                </div>
                {!locationShared ? (
                  <button
                    onClick={shareLocation}
                    disabled={isLoading}
                    className="bg-primary-green hover:bg-primary-terracotta text-white px-4 py-2 rounded-xl text-sm transition-all duration-300 disabled:opacity-50"
                  >
                    {isLoading ? <FaSpinner className="animate-spin" /> : 'شارك موقعك'}
                  </button>
                ) : (
                  <span className="text-green-500 text-sm flex items-center gap-1">
                    <FaCheckCircle /> تم المشاركة
                  </span>
                )}
              </div>
              {locationError && (
                <p className="text-red-500 text-sm mt-2">{locationError}</p>
              )}
              {locationShared && locationData && (
                <p className="text-xs text-primary-dark/40 mt-2">
                  📍 {locationData.lat.toFixed(6)}, {locationData.lng.toFixed(6)}
                </p>
              )}
            </div>

            {/* نموذج بيانات العميل */}
            <div className="bg-white rounded-2xl shadow-lg p-4 space-y-3">
              <input
                type="text"
                placeholder="الاسم الكامل"
                value={customerData.fullName}
                onChange={(e) => setCustomerData({...customerData, fullName: e.target.value})}
                className="w-full p-3 border rounded-xl focus:border-primary-gold outline-none transition-all"
                required
              />
              
              <div className="flex gap-2">
                <input
                  type="tel"
                  placeholder="رقم الهاتف"
                  value={customerData.phone}
                  onChange={(e) => setCustomerData({...customerData, phone: e.target.value})}
                  className="flex-1 p-3 border rounded-xl focus:border-primary-gold outline-none transition-all"
                  required
                />
                {!otpVerified && (
                  <button
                    onClick={sendOTPSimulation}
                    disabled={isLoading || otpSent}
                    className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
                  >
                    <FaWhatsapp className="text-green-600" />
                    {isLoading ? <FaSpinner className="animate-spin" /> : 'إرسال عبر واتساب'}
                  </button>
                )}
              </div>

              {/* OTP */}
              {otpSent && !otpVerified && (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="أدخل رمز التحقق"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="flex-1 p-3 border rounded-xl focus:border-primary-gold outline-none transition-all text-center text-2xl font-bold tracking-[0.5rem]"
                      maxLength={6}
                    />
                    <button
                      onClick={verifyOTP}
                      disabled={isLoading || otp.length < 6}
                      className="bg-primary-green hover:bg-primary-terracotta text-white px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 disabled:opacity-50"
                    >
                      {isLoading ? <FaSpinner className="animate-spin" /> : 'تحقق'}
                    </button>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-primary-dark/40">
                      {otpTimer > 0 ? `⏳ ${otpTimer} ثانية` : ''}
                    </span>
                    <button
                      onClick={resendOTP}
                      disabled={!canResend}
                      className={`${canResend ? 'text-primary-gold hover:text-primary-gold/70' : 'text-gray-400 cursor-not-allowed'}`}
                    >
                      إعادة إرسال الرمز
                    </button>
                  </div>
                  {otpError && <p className="text-red-500 text-sm">{otpError}</p>}
                </div>
              )}

              {otpVerified && (
                <div className="bg-green-50 p-3 rounded-xl flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  <span className="text-green-700 text-sm">تم التحقق من رقم الهاتف ✅</span>
                </div>
              )}

              <input
                type="tel"
                placeholder="رقم هاتف بديل (اختياري)"
                value={customerData.altPhone}
                onChange={(e) => setCustomerData({...customerData, altPhone: e.target.value})}
                className="w-full p-3 border rounded-xl focus:border-primary-gold outline-none transition-all"
              />
              
              <textarea
                placeholder="العنوان بالتفصيل (مع أي معالم قريبة)"
                value={customerData.address}
                onChange={(e) => setCustomerData({...customerData, address: e.target.value})}
                className="w-full p-3 border rounded-xl focus:border-primary-gold outline-none transition-all resize-none h-24"
                required
              />
            </div>

            {canProceedToPayment && (
              <button
                onClick={() => setStep(2)}
                className="w-full bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                متابعة إلى الدفع ←
              </button>
            )}
          </div>

          {/* ملخص الطلب */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-4 sticky top-24">
              <h3 className="text-xl font-bold text-primary-dark mb-4 flex items-center gap-2">
                <FaShieldAlt className="text-primary-gold" />
                ملخص الطلب
              </h3>
              
              {cart.map(item => (
                <div key={item.uniqueId} className="flex justify-between py-2 border-b border-gray-100 text-sm">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-bold text-primary-terracotta">{item.price} ج</span>
                </div>
              ))}
              
              <div className="space-y-2 mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-primary-dark/60">المجموع</span>
                  <span className="font-bold text-primary-dark">{totalPrice} ج</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-dark/60">رسوم التوصيل</span>
                  <span className="font-bold text-primary-dark">حسب الموقع</span>
                </div>
                
                {isDepositRequired && !depositPaid && (
                  <div className="bg-yellow-50 p-3 rounded-xl border border-yellow-200 mt-2">
                    <div className="flex items-start gap-2">
                      <FaExclamationTriangle className="text-yellow-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-yellow-700">دفعة مقدمة مطلوبة</p>
                        <p className="text-xs text-yellow-600">
                          الطلب فوق 1000 ج. مطلوب دفع 10% مقدم ({depositAmount} ج)
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                  <span>الإجمالي</span>
                  <span className="text-primary-terracotta">
                    {isDepositRequired && !depositPaid 
                      ? `${depositAmount} ج (مقدم)`
                      : `${totalPrice} ج`
                    }
                  </span>
                </div>
              </div>

              <div className="mt-4 bg-primary-cream p-3 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-sm text-primary-dark/70">
                  <FaCheckCircle className={`text-xs ${locationShared ? 'text-green-500' : 'text-gray-300'}`} />
                  مشاركة الموقع {locationShared ? '✅' : '❌'}
                </div>
                <div className="flex items-center gap-2 text-sm text-primary-dark/70">
                  <FaCheckCircle className={`text-xs ${otpVerified ? 'text-green-500' : 'text-gray-300'}`} />
                  التحقق من رقم الهاتف {otpVerified ? '✅' : '❌'}
                </div>
                {isDepositRequired && (
                  <div className="flex items-center gap-2 text-sm text-primary-dark/70">
                    <FaCheckCircle className={`text-xs ${depositPaid ? 'text-green-500' : 'text-gray-300'}`} />
                    دفع الدفعة المقدمة {depositPaid ? '✅' : '❌'}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== الصفحة 2: الدفع ===== */}
      {step === 2 && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
              <FaCreditCard className="text-primary-gold" />
              طريقة الدفع
            </h2>

            <div className="bg-white rounded-2xl shadow-lg p-4 space-y-3">
              <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:border-primary-gold transition-all">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={() => setPaymentMethod('cash')}
                  className="accent-primary-gold"
                />
                <div>
                  <p className="font-bold text-primary-dark">دفع عند الاستلام</p>
                  <p className="text-xs text-primary-dark/40">ادفع للمندوب عند وصول الطلب</p>
                </div>
              </label>
              
              <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:border-primary-gold transition-all">
                <input
                  type="radio"
                  name="payment"
                  value="instapay"
                  checked={paymentMethod === 'instapay'}
                  onChange={() => setPaymentMethod('instapay')}
                  className="accent-primary-gold"
                />
                <div>
                  <p className="font-bold text-primary-dark">إنستاباي</p>
                  <p className="text-xs text-primary-dark/40">تحويل فوري عبر إنستاباي</p>
                </div>
              </label>
              
              <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:border-primary-gold transition-all">
                <input
                  type="radio"
                  name="payment"
                  value="orange"
                  checked={paymentMethod === 'orange'}
                  onChange={() => setPaymentMethod('orange')}
                  className="accent-primary-gold"
                />
                <div>
                  <p className="font-bold text-primary-dark">أورانج كاش</p>
                  <p className="text-xs text-primary-dark/40">تحويل عبر أورانج كاش</p>
                </div>
              </label>
            </div>

            {isDepositRequired && !depositPaid && (
              <div className="bg-white rounded-2xl shadow-lg p-4 border-2 border-yellow-400">
                <div className="flex items-center gap-2 mb-3">
                  <FaLock className="text-yellow-500" />
                  <h4 className="font-bold text-primary-dark">دفعة مقدمة مطلوبة</h4>
                </div>
                <p className="text-sm text-primary-dark/60 mb-3">
                  الطلب exceeds 1000 ج. يرجى دفع {depositAmount} ج كدفعة مقدمة لتأكيد الطلب.
                </p>
                <button
                  onClick={() => setDepositPaid(true)}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 rounded-xl transition-all duration-300"
                >
                  دفع الدفعة المقدمة (محاكاة)
                </button>
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-lg p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 accent-primary-gold"
                />
                <div>
                  <p className="text-sm text-primary-dark font-medium">
                    أوافق على الشروط والأحكام
                  </p>
                  <p className="text-xs text-primary-dark/40">
                    أقر بأن بياناتي صحيحة وأتحمل مسؤولية استلام الطلب
                  </p>
                </div>
              </label>
            </div>

            <button
              onClick={confirmOrder}
              disabled={isLoading || !agreedToTerms || (isDepositRequired && !depositPaid)}
              className="w-full bg-primary-green hover:bg-primary-terracotta text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <FaSpinner className="animate-spin" />
                  جاري المعالجة...
                </span>
              ) : (
                `تأكيد الطلب - ${totalPrice} ج`
              )}
            </button>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-4 sticky top-24">
              <h3 className="text-xl font-bold text-primary-dark mb-4">ملخص الطلب</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-primary-dark/60">المنتجات</span>
                  <span>{cart.reduce((acc, item) => acc + item.quantity, 0)} منتجات</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-dark/60">المجموع</span>
                  <span className="font-bold text-primary-dark">{totalPrice} ج</span>
                </div>
                {isDepositRequired && (
                  <div className="flex justify-between text-sm text-yellow-600">
                    <span>دفعة مقدمة (10%)</span>
                    <span>{depositAmount} ج</span>
                  </div>
                )}
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-lg font-bold">
                  <span>الإجمالي النهائي</span>
                  <span className="text-primary-terracotta">
                    {isDepositRequired && !depositPaid
                      ? `${depositAmount} ج (مقدم)`
                      : `${totalPrice} ج`
                    }
                  </span>
                </div>
              </div>

              <div className="mt-4 bg-primary-cream p-3 rounded-xl space-y-1 text-sm">
                <p className="font-bold text-primary-dark">بيانات العميل</p>
                <p className="text-primary-dark/60">{customerData.fullName}</p>
                <p className="text-primary-dark/60 flex items-center gap-2">
                  <FaPhone className="text-primary-gold" size={12} />
                  {customerData.phone}
                  <button onClick={copyPhone} className="text-primary-gold hover:text-primary-gold/70">
                    <FaCopy size={12} />
                  </button>
                </p>
                <p className="text-primary-dark/60 text-xs">{customerData.address}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== الصفحة 3: تأكيد ===== */}
      {step === 3 && orderConfirmed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16 bg-white rounded-2xl shadow-xl max-w-2xl mx-auto"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="text-6xl text-green-500" />
          </div>
          
          <h2 className="text-3xl font-bold text-primary-dark mb-3">🎉 تم تأكيد طلبك!</h2>
          <p className="text-primary-dark/60 max-w-md mx-auto mb-6">
            شكراً لطلبك! سيصلك تأكيد عبر واتساب قريباً. 
            {isDepositRequired && ' تم خصم الدفعة المقدمة بنجاح.'}
          </p>
          
          <div className="bg-primary-cream rounded-xl p-4 max-w-sm mx-auto mb-6 text-right">
            <p className="text-sm text-primary-dark/60">رقم الطلب</p>
            <p className="text-xl font-bold text-primary-dark">#{orderNumber}</p>
            <p className="text-xs text-primary-dark/40 mt-1">
              {new Date().toLocaleString('ar-EG')}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/">
              <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-6 py-2 rounded-xl transition-all duration-300">
                العودة للرئيسية
              </button>
            </Link>
            <Link to="/tracking">
              <button className="bg-primary-green hover:bg-primary-terracotta text-white font-bold px-6 py-2 rounded-xl transition-all duration-300">
                تتبع الطلب
              </button>
            </Link>
          </div>
          
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-primary-dark/40">
            <FaWhatsapp className="text-green-500" />
            <span>سيصلك مندوبنا خلال 30-45 دقيقة</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Checkout