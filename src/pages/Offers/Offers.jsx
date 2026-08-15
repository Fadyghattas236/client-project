/* eslint-disable no-unused-vars */
// src/pages/Offers/Offers.jsx
import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FaTags, FaPercent, FaGift, FaTruck, FaClock, 
  FaFire, FaStar, FaArrowRight, FaCopy, FaCheck,
  FaUtensils, FaPhone, FaMapMarkerAlt, FaShare,
  FaWhatsapp, FaFacebook, FaTwitter, FaSpinner,
  FaChevronLeft, FaChevronRight, FaHeart, FaEye,
  FaBolt,  FaRocket, FaCrown,
  FaGem, FaAward, FaMedal
} from 'react-icons/fa'
import Countdown from 'react-countdown' 
import { useCart } from '../../contexts/CartContext'
import FadeIn from '../../components/animations/FadeIn'

const Offers = () => {
  const { addToCart } = useCart()
  const [activeOffer, setActiveOffer] = useState(0)
  const [copiedCode, setCopiedCode] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const sliderRef = useRef(null)

  // ===== بيانات العروض الرئيسية =====
  const mainOffers = [
    {
      id: 1,
      title: 'خصم 25% على أول طلب',
      description: 'استخدم كود SOFRA25 واحصل على خصم 25% على أول طلب لك',
      discount: 25,
      code: 'SOFRA25',
      expiry: '2024-12-31',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=400&fit=crop',
      color: 'from-primary-gold/40 to-primary-terracotta/40',
      bg: 'bg-gradient-to-br from-primary-gold/10 to-primary-terracotta/10',
      type: 'percentage'
    },
    {
      id: 2,
      title: 'توصيل مجاني',
      description: 'اطلب بأكثر من 100 ج واستمتع بتوصيل مجاني',
      discount: 0,
      code: 'FREEDEL',
      expiry: '2024-09-30',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop',
      color: 'from-green-500/40 to-green-600/40',
      bg: 'bg-gradient-to-br from-green-50/30 to-green-100/30',
      type: 'free_delivery'
    },
    {
      id: 3,
      title: 'هدية مجانية مع كل طلب',
      description: 'احصل على هدية مجانية مع كل طلب بقيمة 150 ج أو أكثر',
      discount: 0,
      code: 'GIFT150',
      expiry: '2024-11-15',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=400&fit=crop',
      color: 'from-pink-500/40 to-pink-600/40',
      bg: 'bg-gradient-to-br from-pink-50/30 to-pink-100/30',
      type: 'gift'
    },
    {
      id: 4,
      title: 'خصم 15% على الكفتة',
      description: 'عرض خاص على الكفتة المشوية لمدة محدودة',
      discount: 15,
      code: 'KOFTA15',
      expiry: '2024-08-30',
      image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=400&fit=crop',
      color: 'from-red-500/40 to-red-600/40',
      bg: 'bg-gradient-to-br from-red-50/30 to-red-100/30',
      type: 'percentage'
    },
  ]

  // ===== بيانات العروض السريعة (الوجبات الجاهزة) =====
  const readyMeals = [
    { id: 1, name: 'شاورما', price: 60, readyTime: '5 دقائق', image: '/images/shawerma.jpg', kitchen: 'مطبخ أم أحمد' },
    { id: 2, name: 'كنافة', price: 40, readyTime: '3 دقائق', image: '/images/kanafeh.jpg', kitchen: 'مطبخ الحلويات' },
    { id: 3, name: 'سمك فيليه', price: 120, readyTime: '8 دقائق', image: '/images/fish.jpg', kitchen: 'مطبخ البحار' },
    { id: 4, name: 'كفتة مشوية', price: 80, readyTime: '6 دقائق', image: '/images/kofta.jpg', kitchen: 'مطبخ أبو علي' },
    { id: 5, name: 'محشى ورق عنب', price: 50, readyTime: '4 دقائق', image: '/images/wr2.jpg', kitchen: 'مطبخ ست الحبايب' },
    { id: 6, name: 'شيش طاووق', price: 70, readyTime: '7 دقائق', image: '/images/shish.jpg', kitchen: 'مطبخ الشيف' },
  ]

  // ===== بيانات أكواد الخصم =====
  const couponCodes = [
    { id: 1, code: 'SOFRA25', discount: 25, expiry: '2024-12-31', used: false, type: 'خصم 25%' },
    { id: 2, code: 'FREEDEL', discount: 0, expiry: '2024-09-30', used: false, type: 'توصيل مجاني' },
    { id: 3, code: 'GIFT150', discount: 0, expiry: '2024-11-15', used: false, type: 'هدية مجانية' },
    { id: 4, code: 'KOFTA15', discount: 15, expiry: '2024-08-30', used: false, type: 'خصم 15%' },
    { id: 5, code: 'WELCOME10', discount: 10, expiry: '2024-10-01', used: false, type: 'خصم 10%' },
  ]

  // ===== العد التنازلي =====
  const [targetDate, setTargetDate] = useState(new Date('2024-12-31T23:59:59'))

  // ===== نسخ الكود =====
  const copyCode = (code) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  // ===== إضافة للسلة =====
  const handleAddToCart = (meal) => {
    const cartItem = {
      id: meal.id,
      name: meal.name,
      price: meal.price,
      image: meal.image,
      kitchen: meal.kitchen,
      quantity: 1,
      size: 'وسط'
    }
    addToCart(cartItem)
  }

  // ===== التنقل في السلايدر =====
  const nextSlide = () => {
    setActiveOffer((prev) => (prev + 1) % mainOffers.length)
  }

  const prevSlide = () => {
    setActiveOffer((prev) => (prev - 1 + mainOffers.length) % mainOffers.length)
  }

  // ===== العد التنازلي =====
  const CountdownRenderer = ({ days, hours, minutes, seconds, completed }) => {
    if (completed) {
      return <span className="text-primary-gold font-bold">انتهى العرض!</span>
    }
    return (
      <div className="flex items-center gap-3">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-dark">{days}</div>
          <div className="text-xs opacity-60">يوم</div>
        </div>
        <span className="text-2xl text-primary-dark/30">:</span>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-dark">{hours}</div>
          <div className="text-xs opacity-60">ساعة</div>
        </div>
        <span className="text-2xl text-primary-dark/30">:</span>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-dark">{minutes}</div>
          <div className="text-xs opacity-60">دقيقة</div>
        </div>
        <span className="text-2xl text-primary-dark/30">:</span>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-gold">{seconds}</div>
          <div className="text-xs opacity-60">ثانية</div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-primary-cream"
    >
      <div className="container mx-auto px-4 py-8">
        {/* ===== شريط إعلاني متحرك (Marquee) ===== */}
        <FadeIn>
          <div className="relative overflow-hidden bg-gradient-to-r from-primary-gold/20 via-primary-terracotta/20 to-primary-gold/20 rounded-2xl py-3 mb-6 border border-primary-gold/20">
            <motion.div
              animate={{ x: ['100%', '-100%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="flex items-center gap-8 whitespace-nowrap"
            >
              <span className="flex items-center gap-2 text-primary-dark font-bold">
                <FaFire className="text-red-500" /> عرض خاص: خصم 25% على أول طلب
              </span>
              <span className="flex items-center gap-2 text-primary-dark font-bold">
                <FaGift className="text-primary-gold" /> هدية مجانية مع كل طلب
              </span>
              <span className="flex items-center gap-2 text-primary-dark font-bold">
                <FaTruck className="text-green-500" /> توصيل مجاني للطلبات فوق 100 ج
              </span>
              <span className="flex items-center gap-2 text-primary-dark font-bold">
                <FaStar className="text-yellow-400" /> عروض حصرية من أفضل المطابخ
              </span>
              <span className="flex items-center gap-2 text-primary-dark font-bold">
                <FaClock className="text-primary-gold" /> عروض محدودة - انتهز الفرصة
              </span>
            </motion.div>
          </div>
        </FadeIn>

        {/* ===== العنوان ===== */}
        <FadeIn>
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-dark flex items-center justify-center gap-3">
              <FaTags className="text-primary-gold" />
              العروض والخصومات
            </h1>
            <p className="text-primary-dark/60 mt-2">استفد من أفضل العروض والخصومات الحصرية</p>
          </div>
        </FadeIn>

        {/* ===== السلايدر الرئيسي ===== */}
        <FadeIn delay={0.2}>
          <div className="relative rounded-3xl overflow-hidden mb-8 group shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOffer}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="relative h-80 md:h-96 overflow-hidden"
              >
                <img 
                  src={mainOffers[activeOffer].image} 
                  alt={mainOffers[activeOffer].title}
                  className="w-full h-full object-cover"
                />
                {/* ✅ طبقة شفافة خفيفة جداً */}
                <div className="absolute inset-0 bg-black/30" />
                
                <div className="absolute inset-0 flex items-center p-8">
                  <div className="max-w-2xl text-white">
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm mb-4">
                        عرض حصري
                      </span>
                    </motion.div>
                    <motion.h2
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg"
                    >
                      {mainOffers[activeOffer].title}
                    </motion.h2>
                    <motion.p
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-white/90 mb-4 drop-shadow-md"
                    >
                      {mainOffers[activeOffer].description}
                    </motion.p>
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="flex flex-wrap items-center gap-4"
                    >
                      <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20">
                        <span className="font-bold">كود: {mainOffers[activeOffer].code}</span>
                      </div>
                      <button
                        onClick={() => copyCode(mainOffers[activeOffer].code)}
                        className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 border border-white/20"
                      >
                        {copiedCode === mainOffers[activeOffer].code ? (
                          <><FaCheck /> تم النسخ</>
                        ) : (
                          <><FaCopy /> نسخ الكود</>
                        )}
                      </button>
                    </motion.div>
                  </div>
                </div>

                {/* شارة الخصم */}
                {mainOffers[activeOffer].discount > 0 && (
                  <div className="absolute top-4 right-4 bg-primary-gold text-primary-dark px-4 py-2 rounded-full font-bold text-lg shadow-lg animate-pulse">
                    {mainOffers[activeOffer].discount}% خصم
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* أزرار التنقل */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
            >
              <FaChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
            >
              <FaChevronRight size={20} />
            </button>

            {/* المؤشرات */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {mainOffers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveOffer(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeOffer ? 'w-8 bg-white' : 'w-2 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </FadeIn>



        {/* ===== الوجبات الجاهزة (التوصيل السريع) ===== */}
        <FadeIn delay={0.6}>
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
                <FaBolt className="text-yellow-500" />
                وجبات جاهزة للتوصيل السريع
              </h2>
              <span className="text-sm text-primary-dark/40 flex items-center gap-1">
                <FaClock className="text-primary-gold" /> جاهزة خلال 10 دقائق
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {readyMeals.map((meal, index) => (
                <motion.div
                  key={meal.id}
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl shadow-md overflow-hidden border-2 border-transparent hover:border-primary-gold transition-all group"
                >
                  <div className="relative h-32 overflow-hidden">
                    <img src={meal.image} alt={meal.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-1 right-1 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <FaBolt size={10} /> جاهزة
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                      <span className="text-white text-xs flex items-center gap-1">
                        <FaClock className="text-primary-gold" /> {meal.readyTime}
                      </span>
                    </div>
                  </div>
                  <div className="p-2 text-center">
                    <p className="text-sm font-bold text-primary-dark truncate">{meal.name}</p>
                    <p className="text-xs text-primary-dark/60 truncate">{meal.kitchen}</p>
                    <p className="text-sm font-bold text-primary-terracotta">{meal.price} ج</p>
                    <button
                      onClick={() => handleAddToCart(meal)}
                      className="mt-1 w-full bg-primary-green hover:bg-primary-terracotta text-white text-xs font-bold py-1 rounded-lg transition-all duration-300"
                    >
                      أضف للسلة
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* ===== بانر جانبي على اليمين ===== */}
        <FadeIn delay={0.7}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-primary-dark mb-4 flex items-center gap-2">
                <FaGift className="text-primary-gold" />
                أكواد الخصم المتاحة
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {couponCodes.slice(0, 4).map((coupon, index) => (
                  <motion.div
                    key={coupon.id}
                    whileHover={{ scale: 1.02, y: -5 }}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.08 }}
                    className="bg-gradient-to-br from-primary-gold/10 to-primary-terracotta/10 rounded-2xl p-4 border border-primary-gold/20 hover:border-primary-gold transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-primary-dark text-lg">{coupon.code}</p>
                        <p className="text-sm text-primary-terracotta font-bold">{coupon.type}</p>
                        <p className="text-xs text-primary-dark/40">ينتهي: {coupon.expiry}</p>
                      </div>
                      <button
                        onClick={() => copyCode(coupon.code)}
                        className="p-2 bg-primary-gold/20 hover:bg-primary-gold/30 rounded-xl transition-all duration-300"
                      >
                        {copiedCode === coupon.code ? (
                          <FaCheck className="text-green-500" />
                        ) : (
                          <FaCopy className="text-primary-dark" />
                        )}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* بانر جانبي */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-gold/30 to-primary-terracotta/30 p-6 flex flex-col justify-between min-h-[200px] border border-primary-gold/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-gold/20 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-terracotta/20 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                <FaGift className="text-4xl text-primary-gold mb-3" />
                <h3 className="text-xl font-bold text-primary-dark">عرض خاص</h3>
                <p className="text-primary-dark/70 text-sm mt-1">خصم 20% على أول طلب</p>
                <p className="text-xs text-primary-dark/40 mt-2">كود: <span className="font-bold text-primary-gold">WELCOME20</span></p>
              </div>
              <button className="relative z-10 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl text-sm transition-all duration-300 self-start mt-4 hover:scale-105">
                استفيد من العرض
              </button>
            </div>
          </div>
        </FadeIn>

        {/* ===== عروض المطابخ ===== */}
        <FadeIn delay={1}>
          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-4 flex items-center gap-2">
              <FaFire className="text-red-500" />
              عروض المطابخ
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'مطبخ أم أحمد', offer: 'خصم 15% على المشاوي', image: '/images/kitchen1.jpg', code: 'KITCHEN15' },
                { name: 'مطبخ ست الحبايب', offer: 'هدية مجانية مع كل طلب', image: '/images/kitchen2.jpg', code: 'FREEGIFT' },
                { name: 'مطبخ الحلويات', offer: 'خصم 20% على الحلويات', image: '/images/kitchen5.jpg', code: 'SWEET20' },
              ].map((kitchen, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -5 }}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-transparent hover:border-primary-gold transition-all"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img src={kitchen.image} alt={kitchen.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="font-bold text-lg">{kitchen.name}</p>
                      <p className="text-sm opacity-90">{kitchen.offer}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="bg-primary-gold text-primary-dark text-xs font-bold px-2 py-0.5 rounded-full">
                          كود: {kitchen.code}
                        </span>
                        <button
                          onClick={() => copyCode(kitchen.code)}
                          className="text-xs bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded-full transition-all duration-300"
                        >
                          نسخ
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </motion.div>
  )
}

export default Offers