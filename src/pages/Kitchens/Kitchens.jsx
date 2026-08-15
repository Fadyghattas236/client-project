/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaSearch, FaStar, FaChevronLeft, FaChevronRight, 
  FaTags, FaUtensils, FaArrowRight, 
  FaTimes, FaPercent, FaGift, FaTruck, 
  FaMapMarkerAlt, FaFire
} from 'react-icons/fa'
import FadeIn from '../../components/animations/FadeIn'
import { Link } from 'react-router-dom'
// ✅ استيراد البيانات
import { allKitchens, categoriesData, arabicLettersData, adsData } from '../../data/kitchensData'

const Kitchens = () => {
  // ===== حالة البحث والفلترة =====
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('الكل')
  const [selectedLetter, setSelectedLetter] = useState('')
  const [currentAdIndex, setCurrentAdIndex] = useState(0)
  const [hoveredCard, setHoveredCard] = useState(null)

  // ===== الفلترة =====
  const filteredKitchens = allKitchens.filter(kitchen => {
    const matchesSearch = kitchen.name.includes(searchTerm) || 
                          kitchen.description.includes(searchTerm) ||
                          kitchen.location.includes(searchTerm)
    const matchesCategory = selectedCategory === 'الكل' || kitchen.category === selectedCategory
    const matchesLetter = !selectedLetter || kitchen.name.startsWith(selectedLetter)
    return matchesSearch && matchesCategory && matchesLetter
  })

  // ===== التلقائي للإعلانات =====
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAdIndex((prev) => (prev + 1) % adsData.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // أيقونات الإعلانات
  const adIcons = {
    FaPercent: <FaPercent className="text-4xl" />,
    FaTruck: <FaTruck className="text-4xl" />,
    FaGift: <FaGift className="text-4xl" />
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* ===== بانر الإعلانات المتحرك ===== */}
      <section className="relative overflow-hidden rounded-3xl h-56 md:h-64 lg:h-72 shadow-2xl group">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentAdIndex}
            initial={{ opacity: 0, scale: 1.1, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotate: -5 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${adsData[currentAdIndex].image})`,
            }}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${adsData[currentAdIndex].overlay} opacity-90`} />
            
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-gold/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-terracotta/20 rounded-full blur-3xl animate-pulse" />
            </div>
            
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(255,255,255,0.05) 30px, rgba(255,255,255,0.05) 31px),
                  repeating-linear-gradient(-45deg, transparent, transparent 30px, rgba(255,255,255,0.05) 30px, rgba(255,255,255,0.05) 31px)
                `,
              }}
            />
            
            <div className="absolute inset-0 flex items-center p-6 md:p-8 lg:p-12 z-10">
              <div className="max-w-2xl">
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4 border border-white/20"
                >
                  <span className="w-2 h-2 bg-primary-gold rounded-full animate-pulse" />
                  <span className="text-white/80 text-xs font-medium">عرض خاص</span>
                </motion.div>
                
                <motion.div
                  initial={{ x: -40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-4 mb-3"
                >
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                    {adIcons[adsData[currentAdIndex].icon]}
                  </div>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg">
                    {adsData[currentAdIndex].title}
                  </h3>
                </motion.div>
                
                <motion.p
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-white/90 text-base md:text-lg lg:text-xl mb-6 drop-shadow-md max-w-lg"
                >
                  {adsData[currentAdIndex].description}
                </motion.p>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
                  >
                    سجل الآن
                    <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 border border-white/30"
                  >
                    اعرف أكثر
                  </motion.button>
                </motion.div>
              </div>
              
              <div className="hidden lg:block absolute bottom-6 right-8 text-white/5 text-8xl font-bold select-none">
                {String(currentAdIndex + 1).padStart(2, '0')}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {adsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentAdIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === currentAdIndex 
                  ? 'w-10 bg-primary-gold shadow-lg shadow-primary-gold/50' 
                  : 'w-3 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={() => setCurrentAdIndex((prev) => (prev - 1 + adsData.length) % adsData.length)}
          className="absolute left-3 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 bg-black/20 backdrop-blur-sm hover:bg-black/40 rounded-full flex items-center justify-center text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
        >
          <FaChevronLeft size={18} />
        </button>
        <button
          onClick={() => setCurrentAdIndex((prev) => (prev + 1) % adsData.length)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 bg-black/20 backdrop-blur-sm hover:bg-black/40 rounded-full flex items-center justify-center text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
        >
          <FaChevronRight size={18} />
        </button>
      </section>

      {/* ===== باقي المحتوى ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* الجانب الأيسر */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-green to-primary-dark p-6 text-white min-h-[200px]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-gold/20 rounded-full blur-2xl" />
            <div className="relative z-10">
              <FaTags className="text-4xl text-primary-gold mb-3" />
              <h4 className="text-xl font-bold mb-2">عروض خاصة</h4>
              <p className="text-white/80 text-sm mb-4">اطلع على أحدث العروض من مطابخنا</p>
              <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl text-sm transition-all duration-300">
                عرض العروض
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-4"
          >
            <h4 className="text-sm font-bold text-primary-dark mb-3">بحث أبجدي</h4>
            <div className="flex flex-wrap gap-1">
              {arabicLettersData.map((letter) => (
                <button
                  key={letter}
                  onClick={() => setSelectedLetter(selectedLetter === letter ? '' : letter)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedLetter === letter
                      ? 'bg-primary-gold text-primary-dark'
                      : 'bg-primary-cream text-primary-dark hover:bg-primary-gold/20'
                  }`}
                >
                  {letter}
                </button>
              ))}
              {selectedLetter && (
                <button
                  onClick={() => setSelectedLetter('')}
                  className="w-8 h-8 rounded-lg bg-red-100 text-red-500 text-xs font-bold"
                >
                  ×
                </button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-4"
          >
            <h4 className="text-sm font-bold text-primary-dark mb-3">التصنيفات</h4>
            <div className="space-y-2">
              {categoriesData.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-right px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedCategory === cat
                      ? 'bg-primary-gold text-primary-dark'
                      : 'hover:bg-primary-cream text-primary-dark/70 hover:text-primary-dark'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ===== الجانب الأيمن ===== */}
        <div className="lg:col-span-3 space-y-6">
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="ابحث عن مطبخ، أكلة، أو منطقة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-4 pr-12 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-primary-gold outline-none transition-all duration-300 text-primary-dark"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-dark/40" />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-primary-dark/40 hover:text-red-500 transition-colors"
                >
                  <FaTimes />
                </button>
              )}
            </div>
            
            <AnimatePresence>
              {searchTerm && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl p-4 z-50 max-h-60 overflow-y-auto"
                >
                  {filteredKitchens.length === 0 ? (
                    <p className="text-primary-dark/60 text-center py-4">لا توجد نتائج</p>
                  ) : (
                    filteredKitchens.map((kitchen) => (
                      <Link to={`/menu/${kitchen.id}`} key={kitchen.id}>
                        <div className="flex items-center gap-3 p-2 hover:bg-primary-cream rounded-xl transition-all cursor-pointer">
                          <img src={kitchen.image} alt={kitchen.name} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <p className="font-bold text-primary-dark">{kitchen.name}</p>
                            <p className="text-xs text-primary-dark/60">{kitchen.location}</p>
                          </div>
                        </div>
                      </Link>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="flex justify-between items-center">
            <p className="text-primary-dark/60 text-sm">
              {filteredKitchens.length} مطبخ
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('الكل')
                setSelectedLetter('')
              }}
              className="text-primary-green hover:text-primary-terracotta text-sm font-medium transition-colors"
            >
              عرض الكل
            </button>
          </div>

          {/* ===== كروت المطابخ ===== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredKitchens.map((kitchen, index) => (
              <FadeIn key={kitchen.id} delay={index * 0.08} direction="up">
                <motion.div
                  whileHover={{ 
                    scale: 1.03, 
                    y: -8,
                    transition: { duration: 0.3 }
                  }}
                  onHoverStart={() => setHoveredCard(kitchen.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary-gold/30"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={kitchen.image}
                      alt={kitchen.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        kitchen.isOpen 
                          ? 'bg-green-500/90 text-white' 
                          : 'bg-red-500/90 text-white'
                      }`}>
                        {kitchen.isOpen ? 'مفتوح' : 'مغلق'}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center gap-1">
                      <FaStar className="text-yellow-400" />
                      {kitchen.rating}
                    </div>
                    {kitchen.offer && (
                      <div className="absolute top-3 left-3 bg-primary-gold/90 backdrop-blur-sm px-3 py-1 rounded-full text-primary-dark text-xs font-bold flex items-center gap-1">
                        <FaFire className="text-red-500" />
                        {kitchen.offer}
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-primary-dark group-hover:text-primary-gold transition-colors">
                          {kitchen.name}
                        </h3>
                        <p className="text-xs text-primary-dark/60">{kitchen.category}</p>
                      </div>
                      <span className="text-primary-dark/40 text-sm">
                        <FaStar className="inline text-yellow-400" /> {kitchen.reviewsCount}
                      </span>
                    </div>

                    <p className="text-sm text-primary-dark/70 mb-3 line-clamp-2">
                      {kitchen.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-primary-dark/60 mb-3">
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="text-primary-green" />
                        {kitchen.location}
                      </span>
                      {kitchen.delivery && (
                        <span className="flex items-center gap-1 text-primary-gold">
                          <FaTruck />
                          توصيل
                        </span>
                      )}
                    </div>

                    <Link to={`/menu/${kitchen.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-primary-green hover:bg-primary-terracotta text-white font-bold py-2.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                      >
                        <span>عرض المنيو</span>
                        <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          {filteredKitchens.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white rounded-2xl shadow-lg"
            >
              <FaUtensils className="text-6xl text-primary-dark/20 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-primary-dark mb-2">لا توجد نتائج</h3>
              <p className="text-primary-dark/60">جرب تغيير كلمات البحث أو التصنيفات</p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default Kitchens