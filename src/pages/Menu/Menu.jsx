/* eslint-disable no-unused-vars */
// src/pages/Menu/Menu.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaStar, FaClock, FaTruck, FaPhone, FaMapMarkerAlt, 
  FaChevronLeft, FaChevronRight, FaPlay, FaPause,
  FaInstagram, FaFacebook, FaWhatsapp, FaArrowRight,
  FaUserCheck, FaQuoteRight, FaTags, FaFire, FaUtensils,
  FaSearch, FaFilter, FaArrowLeft, FaEye
} from 'react-icons/fa'
import FadeIn from '../../components/animations/FadeIn'
import { allKitchens } from '../../data/kitchensData'

const Menu = () => {
  const { id } = useParams()
  
  // ✅ كل الـ Hooks في الأعلى
  const [activeCategory, setActiveCategory] = useState('الكل')
  const [isPlaying, setIsPlaying] = useState(false)
  const [hoveredItem, setHoveredItem] = useState(null)
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0)
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play()
      } else {
        videoRef.current.pause()
      }
    }
  }, [isPlaying])

  // ===== جلب بيانات المطبخ حسب الـ ID =====
  const kitchenData = allKitchens.find(k => k.id === parseInt(id))

  // ===== لو المطبخ مش موجود =====
  if (!kitchenData) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-primary-dark">المطبخ غير موجود</h2>
        <p className="text-primary-dark/60 mt-2">عذراً، المطبخ الذي تبحث عنه غير موجود</p>
        <Link to="/kitchens" className="inline-block mt-4 bg-primary-green text-white font-bold px-6 py-2 rounded-xl hover:bg-primary-terracotta transition-colors">
          العودة للمطابخ
        </Link>
      </div>
    )
  }

  // ===== بيانات الأكلات =====
  const menuItems = kitchenData.menuItems || []
  const reviews = kitchenData.reviews || []
  const chefs = kitchenData.chefs || []
  const gallery = kitchenData.gallery || []

  // فلترة الأكلات
  const filteredItems = activeCategory === 'الكل' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  const bestSellers = menuItems.filter(item => item.isBestSeller)

  const nextGallery = () => {
    if (gallery.length > 0) {
      setCurrentGalleryIndex((prev) => (prev + 1) % gallery.length)
    }
  }

  const prevGallery = () => {
    if (gallery.length > 0) {
      setCurrentGalleryIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-12"
    >
      {/* ===== زر العودة ===== */}
      <Link to="/kitchens" className="inline-flex items-center gap-2 text-primary-dark hover:text-primary-green transition-colors font-medium">
        <FaArrowLeft />
        العودة إلى المطابخ
      </Link>

      {/* ===== القسم الأول: Cover + Logo + معلومات المطبخ ===== */}
      <section className="relative overflow-hidden rounded-3xl">
        <div 
          className="relative h-72 md:h-96 lg:h-[400px] bg-cover bg-center"
          style={{ backgroundImage: `url(${kitchenData.coverImage || '/images/default-cover.jpg'})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/50 to-transparent" />
          
          {/* فيديو خلفية */}
          {kitchenData.video && (
            <div className="absolute inset-0 opacity-30">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                src={kitchenData.video}
                loop
                muted
                playsInline
              />
            </div>
          )}
          
          {/* زر تشغيل الفيديو */}
          {kitchenData.video && (
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 border border-white/20"
            >
              {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
            </button>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-end gap-6 z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-white/10 backdrop-blur-md border-2 border-white/20 p-2 flex items-center justify-center shadow-2xl"
            >
              <img 
                src={kitchenData.logo || '/images/default-logo.png'} 
                alt={kitchenData.name} 
                className="w-full h-full object-contain"
              />
            </motion.div>
            
            <div className="flex-1">
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg"
              >
                {kitchenData.name}
              </motion.h1>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 mt-2 text-white/90"
              >
                <span className="flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  {kitchenData.rating || 0} ({kitchenData.reviewsCount || 0} تقييم)
                </span>
                <span className="flex items-center gap-1">
                  <FaMapMarkerAlt className="text-primary-gold" />
                  {kitchenData.location || ''}
                </span>
                <span className="flex items-center gap-1">
                  <FaClock className="text-primary-gold" />
                  {kitchenData.isOpen ? 'مفتوح الآن' : 'مغلق'}
                </span>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* معلومات سريعة */}
        <div className="bg-white p-4 md:p-6 grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-primary-gold/10">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-dark">{kitchenData.stats?.items || '+50'}</p>
            <p className="text-sm text-primary-dark/60">أكلة متنوعة</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-dark">{kitchenData.stats?.customers || '+1000'}</p>
            <p className="text-sm text-primary-dark/60">عميل سعيد</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-dark">{kitchenData.rating || 0}</p>
            <p className="text-sm text-primary-dark/60">متوسط التقييم</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-dark">{kitchenData.stats?.deliveryTime || '30'}</p>
            <p className="text-sm text-primary-dark/60">دقيقة متوسط التوصيل</p>
          </div>
        </div>
      </section>

      {/* ===== القسم الثاني: نبذة عن المطبخ ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FadeIn direction="right" className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-primary-dark mb-4 flex items-center gap-2">
              <FaUtensils className="text-primary-gold" />
              نبذة عن المطبخ
            </h2>
            <p className="text-primary-dark/70 leading-relaxed">
              {kitchenData.description || ''}
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <span className="flex items-center gap-2 text-sm text-primary-dark/60">
                <FaPhone className="text-primary-green" />
                {kitchenData.phone || ''}
              </span>
              <span className="flex items-center gap-2 text-sm text-primary-dark/60">
                <FaMapMarkerAlt className="text-primary-terracotta" />
                {kitchenData.location || ''}
              </span>
            </div>
            <div className="flex gap-3 mt-4">
              <a href={kitchenData.social?.facebook || '#'} className="text-[#1877F2] hover:text-[#0d65d9] transition-colors">
                <FaFacebook size={24} />
              </a>
              <a href={kitchenData.social?.instagram || '#'} className="text-[#E4405F] hover:text-[#c13584] transition-colors">
                <FaInstagram size={24} />
              </a>
              <a href={kitchenData.social?.whatsapp || '#'} className="text-[#25D366] hover:text-[#128C7E] transition-colors">
                <FaWhatsapp size={24} />
              </a>
            </div>
          </div>
        </FadeIn>

        {kitchenData.offer && (
          <FadeIn direction="left" delay={0.2}>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-gold to-primary-terracotta p-6 text-white min-h-[200px] flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div>
                <FaTags className="text-4xl mb-3" />
                <h3 className="text-xl font-bold">{kitchenData.offer.title || 'عرض خاص'}</h3>
                <p className="text-white/90 text-sm mt-1">{kitchenData.offer.description || ''}</p>
              </div>
              <button className="mt-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold px-4 py-2 rounded-xl text-sm transition-all duration-300 self-start">
                استفيد من العرض
              </button>
            </div>
          </FadeIn>
        )}
      </div>

      {/* ===== القسم الثالث: الطهاة ===== */}
      {chefs.length > 0 && (
        <FadeIn>
          <section>
            <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
              <FaUserCheck className="text-primary-gold" />
              طهاة المطبخ
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {chefs.map((chef, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={chef.image || '/images/default-chef.jpg'} 
                      alt={chef.name} 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <p className="text-white font-bold">{chef.name || ''}</p>
                      <p className="text-white/80 text-sm">{chef.specialty || ''}</p>
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <p className="text-xs text-primary-dark/60">خبرة {chef.experience || ''}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </FadeIn>
      )}

      {/* ===== القسم الرابع: معرض الصور ===== */}
      {gallery.length > 0 && (
        <FadeIn>
          <section>
            <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
              <FaStar className="text-primary-gold" />
              معرض المطبخ
            </h2>
            <div className="relative overflow-hidden rounded-2xl">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentGalleryIndex}
                    src={gallery[currentGalleryIndex] || '/images/default-gallery.jpg'}
                    alt={`معرض المطبخ ${currentGalleryIndex + 1}`}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                
                <button
                  onClick={prevGallery}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
                >
                  <FaChevronLeft size={20} />
                </button>
                <button
                  onClick={nextGallery}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
                >
                  <FaChevronRight size={20} />
                </button>
                
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                  {gallery.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentGalleryIndex(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentGalleryIndex ? 'w-8 bg-white' : 'w-2 bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </FadeIn>
      )}

      {/* ===== القسم الخامس: التصنيفات والأكلات ===== */}
      <FadeIn>
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
              <FaFire className="text-primary-terracotta" />
              قائمة الأكلات
            </h2>
            
            <div className="flex flex-wrap gap-2">
              {kitchenData.categories && kitchenData.categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-primary-gold text-primary-dark shadow-lg'
                      : 'bg-primary-cream text-primary-dark/70 hover:bg-primary-gold/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id || index}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.03, y: -5 }}
                onHoverStart={() => setHoveredItem(item.id)}
                onHoverEnd={() => setHoveredItem(null)}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-transparent hover:border-primary-gold transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image || '/images/default-meal.jpg'} 
                    alt={item.name} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  {item.isBestSeller && (
                    <div className="absolute top-3 right-3 bg-primary-gold text-primary-dark text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <FaFire className="text-red-500" />
                      الأكثر طلباً
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full text-white text-xs flex items-center gap-1">
                    <FaClock className="text-primary-gold" />
                    {item.prepTime || 'غير محدد'}
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-lg font-bold text-primary-dark">{item.name || ''}</h3>
                    <span className="text-primary-terracotta font-bold">{item.price || 0} ج</span>
                  </div>
                  <p className="text-sm text-primary-dark/60 mb-2">{item.description || ''}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-primary-dark/60">
                      <FaStar className="text-yellow-400" />
                      {item.rating || 0}
                    </span>
                    <span className="text-primary-dark/40">{item.calories || 0} سعرة</span>
                  </div>
                  {/* ✅ إضافة زر عرض التفاصيل */}
                  <Link to={`/menu/${kitchenData.id}/product/${item.id}`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full mt-3 bg-primary-green hover:bg-primary-terracotta text-white font-bold py-2 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                    >
                      <FaEye />
                      عرض التفاصيل
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* ===== القسم السادس: الأكلات الأكثر طلباً ===== */}
      {bestSellers.length > 0 && (
        <FadeIn>
          <section className="bg-gradient-to-br from-primary-cream to-white rounded-3xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
              <FaFire className="text-primary-gold" />
              الأكثر طلباً
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {bestSellers.map((item, index) => (
                <motion.div
                  key={item.id || index}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl shadow-md overflow-hidden text-center border-2 border-primary-gold/20 hover:border-primary-gold transition-all p-4"
                >
                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-2">
                    <img src={item.image || '/images/default-meal.jpg'} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-bold text-primary-dark text-sm">{item.name || ''}</h4>
                  <p className="text-primary-terracotta font-bold">{item.price || 0} ج</p>
                </motion.div>
              ))}
            </div>
          </section>
        </FadeIn>
      )}

      {/* ===== القسم السابع: تقييمات العملاء ===== */}
      {reviews.length > 0 && (
        <FadeIn>
          <section>
            <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
              <FaQuoteRight className="text-primary-gold" />
              آراء العملاء
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review, index) => (
                <motion.div
                  key={review.id || index}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white rounded-2xl shadow-lg p-6 border-2 border-transparent hover:border-primary-gold transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-primary-green text-white flex items-center justify-center font-bold text-lg">
                      {review.name?.charAt(0) || '?'}
                    </div>
                    <div>
                      <p className="font-bold text-primary-dark">{review.name || 'مستخدم'}</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={i < (review.rating || 0) ? 'text-yellow-400' : 'text-gray-300'} size={14} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-primary-dark/70 text-sm leading-relaxed">{review.comment || ''}</p>
                  <p className="text-primary-dark/40 text-xs mt-2">{review.date || ''}</p>
                </motion.div>
              ))}
            </div>
          </section>
        </FadeIn>
      )}
    </motion.div>
  )
}

export default Menu