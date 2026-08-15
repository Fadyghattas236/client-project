/* eslint-disable no-unused-vars */
// src/pages/Meals/Meals.jsx
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FaSearch, FaFilter, FaStar, FaClock, FaFire,
  FaUtensils, FaShoppingCart, FaHeart, FaArrowRight,
  FaChevronLeft, FaChevronRight, FaTags, FaTruck,
  FaCheckCircle, FaSpinner, FaTimes, FaEye
} from 'react-icons/fa'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../hooks/useAuth'
import FadeIn from '../../components/animations/FadeIn'
import { allKitchens } from '../../data/kitchensData'

const Meals = () => {
  const { addToCart } = useCart()
  const { user } = useAuth()
  
  // ===== حالة البحث والفلترة =====
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('الكل')
  const [selectedKitchen, setSelectedKitchen] = useState('الكل')
  const [sortBy, setSortBy] = useState('popular')
  const [cartAnimating, setCartAnimating] = useState(null)
  const [likedMeals, setLikedMeals] = useState([])
  
  // ===== استخراج كل الوجبات من كل المطابخ =====
  const allMeals = allKitchens.flatMap(kitchen => 
    (kitchen.menuItems || []).map(meal => ({
      ...meal,
      kitchenName: kitchen.name,
      kitchenId: kitchen.id,
      kitchenRating: kitchen.rating,
      kitchenImage: kitchen.image,
      kitchenLocation: kitchen.location,
      // ✅ تأكد من وجود category
      category: meal.category || 'أخرى'
    }))
  )

  // ===== التصنيفات (تُستخرج من البيانات نفسها) =====
  const categories = ['الكل', ...new Set(allMeals.map(m => m.category))]

  // ===== أكثر الوجبات طلباً =====
  const bestSellers = allMeals
    .filter(meal => meal.isBestSeller === true)
    .slice(0, 6)

  // ===== وجبات موصى بها =====
  const recommendedMeals = allMeals
    .filter(meal => meal.rating >= 4.7)
    .slice(0, 4)

  // ===== فلترة الوجبات =====
  const filteredMeals = allMeals.filter(meal => {
    const mealCategory = meal.category || 'أخرى'
    const matchesSearch = (meal.name || '').includes(searchTerm) || 
                          (meal.kitchenName || '').includes(searchTerm) ||
                          (mealCategory || '').includes(searchTerm)
    const matchesCategory = selectedCategory === 'الكل' || mealCategory === selectedCategory
    const matchesKitchen = selectedKitchen === 'الكل' || meal.kitchenName === selectedKitchen
    return matchesSearch && matchesCategory && matchesKitchen
  })

  // ===== ترتيب الوجبات =====
  const sortedMeals = [...filteredMeals].sort((a, b) => {
    switch(sortBy) {
      case 'popular': return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0)
      case 'rating': return (b.rating || 0) - (a.rating || 0)
      case 'price-low': return (a.price || 0) - (b.price || 0)
      case 'price-high': return (b.price || 0) - (a.price || 0)
      default: return 0
    }
  })

  // ===== إضافة للسلة =====
  const handleAddToCart = (meal, e) => {
    e.stopPropagation()
    setCartAnimating(meal.id)
    
    const cartItem = {
      id: meal.id,
      name: meal.name,
      price: meal.price,
      image: meal.image || '/images/default-meal.jpg',
      kitchen: meal.kitchenName,
      quantity: 1,
      size: 'وسط'
    }
    
    addToCart(cartItem)
    
    setTimeout(() => setCartAnimating(null), 1000)
  }

  // ===== إعجاب بالوجبة =====
  const toggleLike = (mealId, e) => {
    e.stopPropagation()
    setLikedMeals(prev => 
      prev.includes(mealId) 
        ? prev.filter(id => id !== mealId)
        : [...prev, mealId]
    )
  }

  // ===== كروت التصنيفات =====
  const categoryCards = categories
    .filter(cat => cat !== 'الكل')
    .map(cat => {
      const icons = {
        'مشاوي': '🥩',
        'مأكولات بحرية': '🦐',
        'حلويات': '🍰',
        'مقبلات': '🥗',
        'أكلات شعبية': '🍲',
        'معجنات': '🥐'
      }
      const colors = {
        'مشاوي': 'from-red-500 to-red-600',
        'مأكولات بحرية': 'from-blue-500 to-blue-600',
        'حلويات': 'from-pink-500 to-pink-600',
        'مقبلات': 'from-green-500 to-green-600',
        'أكلات شعبية': 'from-orange-500 to-orange-600',
        'معجنات': 'from-yellow-500 to-yellow-600'
      }
      return {
        name: cat,
        icon: icons[cat] || '🍽️',
        color: colors[cat] || 'from-gray-500 to-gray-600',
        count: allMeals.filter(m => m.category === cat).length
      }
    })

  // ===== الحصول على أسماء المطابخ الفريدة =====
  const kitchenNames = ['الكل', ...new Set(allMeals.map(m => m.kitchenName))]

  // ===== إعادة تعيين الفلتر =====
  const resetFilters = () => {
    setSearchTerm('')
    setSelectedCategory('الكل')
    setSelectedKitchen('الكل')
    setSortBy('popular')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-primary-cream"
    >
      <div className="container mx-auto px-4 py-8">
        {/* ===== الهيرو ===== */}
        <FadeIn>
          <div className="relative rounded-3xl overflow-hidden h-48 md:h-64 mb-8">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop" 
              alt="أشهى الوجبات" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 to-transparent flex items-center p-8">
              <div className="max-w-lg">
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">اكتشف أشهى الوجبات</h1>
                <p className="text-white/80 text-sm md:text-base">من أفضل المطابخ في مكان واحد</p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ===== التصنيفات ===== */}
        <FadeIn delay={0.2}>
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
                <FaTags className="text-primary-gold" />
                التصنيفات
              </h2>
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-primary-gold text-primary-dark shadow-lg'
                        : 'bg-white text-primary-dark/70 hover:bg-primary-gold/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categoryCards.map((cat, index) => (
                <motion.div
                  key={cat.name}
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-gradient-to-br ${cat.color} rounded-2xl p-4 text-white cursor-pointer shadow-lg hover:shadow-xl transition-all`}
                  onClick={() => setSelectedCategory(cat.name)}
                >
                  <div className="text-3xl mb-2">{cat.icon}</div>
                  <p className="font-bold text-sm">{cat.name}</p>
                  <p className="text-xs opacity-80">{cat.count} وجبة</p>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* ===== البحث والفلترة ===== */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-primary-dark/30" />
              <input
                type="text"
                placeholder="ابحث عن وجبة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 pr-12 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="p-3 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none transition-all bg-white"
              >
                <option value="popular">الأكثر طلباً</option>
                <option value="rating">الأعلى تقييماً</option>
                <option value="price-low">السعر: من الأقل</option>
                <option value="price-high">السعر: من الأعلى</option>
              </select>
            </div>
            {(searchTerm || selectedCategory !== 'الكل' || selectedKitchen !== 'الكل') && (
              <button
                onClick={resetFilters}
                className="text-sm text-red-500 hover:text-red-600 transition-colors"
              >
                <FaTimes className="inline mr-1" />
                إعادة تعيين
              </button>
            )}
          </div>
        </div>

        {/* ===== الأكثر طلباً ===== */}
        {bestSellers.length > 0 && (
          <FadeIn delay={0.4}>
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
                  <FaFire className="text-red-500" />
                  الأكثر طلباً
                </h2>
                <span className="text-sm text-primary-dark/40">{bestSellers.length} وجبة</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {bestSellers.map((meal, index) => (
                  <motion.div
                    key={meal.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.08 }}
                    className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary-gold transition-all"
                    onClick={() => window.location.href = `/menu/${meal.kitchenId}/product/${meal.id}`}
                  >
                    <div className="relative h-28 overflow-hidden">
                      <img src={meal.image || '/images/default-meal.jpg'} alt={meal.name} className="w-full h-full object-cover" />
                      <span className="absolute top-1 right-1 bg-primary-gold text-primary-dark text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <FaFire className="text-red-500" size={10} />
                        حار
                      </span>
                    </div>
                    <div className="p-2 text-center">
                      <p className="text-sm font-bold text-primary-dark truncate">{meal.name}</p>
                      <p className="text-xs text-primary-dark/60 truncate">{meal.kitchenName}</p>
                      <p className="text-sm font-bold text-primary-terracotta">{meal.price} ج</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {/* ===== موصى لك ===== */}
        {recommendedMeals.length > 0 && (
          <FadeIn delay={0.6}>
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
                  <FaStar className="text-yellow-400" />
                  موصى لك
                </h2>
                {user && (
                  <span className="text-sm text-primary-dark/40">بناءً على تفضيلاتك</span>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {recommendedMeals.map((meal, index) => (
                  <motion.div
                    key={meal.id}
                    whileHover={{ scale: 1.03, y: -5 }}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-transparent hover:border-primary-gold transition-all group"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img src={meal.image || '/images/default-meal.jpg'} alt={meal.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-full text-white text-xs flex items-center gap-1">
                        <FaStar className="text-yellow-400" /> {meal.rating}
                      </div>
                      <button
                        onClick={(e) => toggleLike(meal.id, e)}
                        className="absolute top-2 left-2 p-2 rounded-full bg-white/90 hover:bg-white transition-all"
                      >
                        <FaHeart className={likedMeals.includes(meal.id) ? 'text-red-500' : 'text-primary-dark/30'} />
                      </button>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-primary-dark">{meal.name}</h4>
                      <p className="text-sm text-primary-dark/60">{meal.kitchenName}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-primary-terracotta">{meal.price} ج</span>
                        <button
                          onClick={(e) => handleAddToCart(meal, e)}
                          className="relative p-2 bg-primary-green hover:bg-primary-terracotta text-white rounded-xl transition-all duration-300"
                        >
                          {cartAnimating === meal.id ? (
                            <FaSpinner className="animate-spin" size={16} />
                          ) : (
                            <FaShoppingCart size={16} />
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {/* ===== كل الوجبات ===== */}
        <FadeIn delay={0.8}>
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-primary-dark flex items-center gap-2">
                <FaUtensils className="text-primary-gold" />
                جميع الوجبات
              </h2>
              <span className="text-sm text-primary-dark/40">
                {sortedMeals.length} وجبة {searchTerm && `نتائج بحث عن "${searchTerm}"`}
                {selectedCategory !== 'الكل' && ` • ${selectedCategory}`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedMeals.length > 0 ? (
                sortedMeals.map((meal, index) => (
                  <FadeIn key={meal.id || index} delay={index * 0.03} direction="up">
                    <motion.div
                      whileHover={{ scale: 1.03, y: -5 }}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-transparent hover:border-primary-gold transition-all group"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img src={meal.image || '/images/default-meal.jpg'} alt={meal.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        {meal.isBestSeller && (
                          <span className="absolute top-2 right-2 bg-primary-gold text-primary-dark text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <FaFire className="text-red-500" size={10} />
                            الأكثر طلباً
                          </span>
                        )}
                        <button
                          onClick={(e) => toggleLike(meal.id, e)}
                          className="absolute top-2 left-2 p-2 rounded-full bg-white/90 hover:bg-white transition-all"
                        >
                          <FaHeart className={likedMeals.includes(meal.id) ? 'text-red-500' : 'text-primary-dark/30'} />
                        </button>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                          <div className="flex items-center gap-2 text-white text-xs">
                            <FaStar className="text-yellow-400" /> {meal.rating || 0}
                            <span className="opacity-80">|</span>
                            <FaClock className="text-primary-gold" /> {meal.prepTime || 'غير محدد'}
                          </div>
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-bold text-primary-dark">{meal.name}</h4>
                            <p className="text-sm text-primary-dark/60">{meal.kitchenName}</p>
                            <p className="text-xs text-primary-dark/40">{meal.category}</p>
                          </div>
                          <span className="font-bold text-primary-terracotta">{meal.price} ج</span>
                        </div>

                        <div className="flex items-center gap-2 mt-3">
                          <Link to={`/menu/${meal.kitchenId}`} className="flex-1">
                            <button className="w-full bg-primary-cream hover:bg-primary-gold/20 text-primary-dark text-sm font-bold py-2 rounded-xl transition-all duration-300">
                              عرض المطبخ
                            </button>
                          </Link>
                          <button
                            onClick={(e) => handleAddToCart(meal, e)}
                            className="p-2 bg-primary-green hover:bg-primary-terracotta text-white rounded-xl transition-all duration-300 flex-1 flex items-center justify-center gap-1 text-sm font-bold"
                          >
                            {cartAnimating === meal.id ? (
                              <FaSpinner className="animate-spin" size={16} />
                            ) : (
                              <>
                                <FaShoppingCart size={14} />
                                أضف
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </FadeIn>
                ))
              ) : (
                <div className="col-span-full text-center py-16 bg-white rounded-2xl shadow-lg">
                  <FaUtensils className="text-6xl text-primary-dark/20 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-primary-dark mb-2">لا توجد وجبات</h3>
                  <p className="text-primary-dark/60">جرب تغيير كلمات البحث أو التصنيفات</p>
                  <button
                    onClick={resetFilters}
                    className="mt-4 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-6 py-2 rounded-xl transition-all duration-300"
                  >
                    عرض جميع الوجبات
                  </button>
                </div>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </motion.div>
  )
}

export default Meals