/* eslint-disable no-unused-vars */
// src/components/common/CartSidebar.jsx
import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaTimes, FaShoppingCart, FaTrash, FaPlus, FaMinus,
  FaArrowRight, FaCreditCard, FaTruck, FaGift,
  FaCheckCircle, FaUtensils, FaStar, FaClock
} from 'react-icons/fa'
import { useCart } from '../../contexts/CartContext'

const CartSidebar = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart()
  const navigate = useNavigate()
  const sidebarRef = useRef(null)
  const [removingId, setRemovingId] = useState(null)

  // ===== إغلاق السايدبار عند الضغط خارجها =====
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        onClose()
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  // ===== إغلاق بالـ Escape =====
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  // ===== حذف منتج مع أنيميشن =====
  const handleRemove = (id) => {
    setRemovingId(id)
    setTimeout(() => {
      removeFromCart(id)
      setRemovingId(null)
    }, 300)
  }

  // ===== التنقل لصفحة السلة =====
  const handleGoToCart = () => {
    onClose()
    navigate('/cart')
  }

  // ===== حساب السعر الإجمالي للمنتج =====
  const getItemTotal = (item) => {
    const itemPrice = item.itemPrice || item.basePrice || 0
    return item.price || (itemPrice * item.quantity)
  }

  // ===== السلة فارغة =====
  if (cart.length === 0) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-50"
              onClick={onClose}
            />
            
            <motion.div
              ref={sidebarRef}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 250 }}
              className="fixed top-0 right-0 w-full sm:w-96 h-full bg-gradient-to-b from-white to-primary-cream shadow-2xl z-50 flex flex-col"
            >
              {/* الهيدر */}
              <div className="flex items-center justify-between p-5 border-b border-primary-gold/10 bg-white/80 backdrop-blur-sm">
                <h2 className="text-xl font-bold text-primary-dark flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-primary-gold/20 flex items-center justify-center">
                    <FaShoppingCart className="text-primary-gold" size={18} />
                  </div>
                  سلة التسوق
                </h2>
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full hover:bg-primary-cream transition-all duration-300 flex items-center justify-center hover:rotate-90"
                >
                  <FaTimes className="text-primary-dark" size={18} />
                </button>
              </div>

              {/* المحتوى الفارغ */}
              <div className="flex-1 flex flex-col items-center justify-center p-8">
                <motion.div
                  initial={{ scale: 0.8, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className="w-28 h-28 bg-gradient-to-br from-primary-cream to-primary-gold/10 rounded-full flex items-center justify-center mb-6 shadow-lg"
                >
                  <FaShoppingCart className="text-5xl text-primary-dark/30" />
                </motion.div>
                <h3 className="text-2xl font-bold text-primary-dark mb-2">سلة فارغة</h3>
                <p className="text-primary-dark/60 text-center mb-6 max-w-xs">
                  لم تقم بإضافة أي منتجات بعد. ابدأ بتصفح المطابخ واكتشف أشهى الأكلات!
                </p>
                <button
                  onClick={onClose}
                  className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  تصفح المطابخ
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50"
            onClick={onClose}
          />
          
          <motion.div
            ref={sidebarRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 250 }}
            className="fixed top-0 right-0 w-full sm:w-96 h-full bg-gradient-to-b from-white to-primary-cream shadow-2xl z-50 flex flex-col"
          >
            {/* ===== الهيدر ===== */}
            <div className="flex items-center justify-between p-5 border-b border-primary-gold/10 bg-white/80 backdrop-blur-sm flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-gold/20 flex items-center justify-center relative">
                  <FaShoppingCart className="text-primary-gold" size={18} />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-terracotta text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-primary-dark">سلة التسوق</h2>
                  <p className="text-xs text-primary-dark/50">{totalItems} منتجات</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full hover:bg-primary-cream transition-all duration-300 flex items-center justify-center hover:rotate-90"
              >
                <FaTimes className="text-primary-dark" size={18} />
              </button>
            </div>

            {/* ===== قائمة المنتجات ===== */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
              {cart.map((item) => {
                const totalItemPrice = getItemTotal(item)
                const itemPrice = item.itemPrice || item.basePrice || 0
                const isRemoving = removingId === item.uniqueId
                
                return (
                  <motion.div
                    key={item.uniqueId}
                    layout
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ 
                      opacity: isRemoving ? 0 : 1,
                      x: isRemoving ? 50 : 0,
                      scale: isRemoving ? 0.8 : 1,
                      height: isRemoving ? 0 : 'auto'
                    }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.3 }}
                    className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-primary-gold/5 hover:border-primary-gold/20"
                  >
                    {/* شريط جانبي ملون */}
                    <div className="absolute top-0 bottom-0 right-0 w-1 bg-gradient-to-b from-primary-gold to-primary-terracotta opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="p-3 flex gap-3">
                      {/* صورة المنتج */}
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-primary-cream shadow-inner">
                        <img 
                          src={item.image || '/images/default-meal.jpg'} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {/* شارة الكمية */}
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary-gold text-primary-dark text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                          {item.quantity}
                        </div>
                      </div>

                      {/* معلومات المنتج */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-bold text-primary-dark text-sm group-hover:text-primary-gold transition-colors truncate">
                              {item.name}
                            </h4>
                            <p className="text-xs text-primary-dark/50 truncate flex items-center gap-1">
                              <FaUtensils size={10} />
                              {item.kitchen || 'مطبخ'}
                            </p>
                            
                            {/* تفاصيل سريعة */}
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {item.sizeName && (
                                <span className="text-[10px] bg-primary-cream px-2 py-0.5 rounded-full text-primary-dark/70">
                                  {item.sizeName}
                                </span>
                              )}
                              {item.addonsList && item.addonsList.length > 0 && (
                                <span className="text-[10px] bg-primary-gold/10 px-2 py-0.5 rounded-full text-primary-gold">
                                  +{item.addonsList.length} إضافات
                                </span>
                              )}
                              {item.spiceName && item.spiceName !== 'وسط' && (
                                <span className="text-[10px] bg-red-50 px-2 py-0.5 rounded-full text-red-500">
                                  🌶️ {item.spiceName}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {/* زر حذف - فوق السعر */}
                          <button
                            onClick={() => handleRemove(item.uniqueId)}
                            className="w-7 h-7 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 flex items-center justify-center flex-shrink-0 ml-2 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100"
                          >
                            <FaTrash size={12} />
                          </button>
                        </div>

                        {/* السعر والتحكم */}
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-primary-terracotta text-sm">
                            {totalItemPrice} ج
                          </span>
                          <div className="flex items-center gap-1 bg-primary-cream/50 rounded-full p-0.5">
                            <button
                              onClick={() => updateQuantity(item.uniqueId, item.quantity - 1)}
                              className="w-7 h-7 rounded-full hover:bg-white hover:shadow-md transition-all duration-300 flex items-center justify-center text-xs text-primary-dark hover:text-primary-terracotta"
                            >
                              <FaMinus size={10} />
                            </button>
                            <span className="w-7 text-center text-sm font-bold text-primary-dark">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.uniqueId, item.quantity + 1)}
                              className="w-7 h-7 rounded-full hover:bg-white hover:shadow-md transition-all duration-300 flex items-center justify-center text-xs text-primary-dark hover:text-primary-terracotta"
                            >
                              <FaPlus size={10} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}

              {/* زر تفريغ السلة */}
              <button
                onClick={() => {
                  if (window.confirm('هل أنت متأكد من تفريغ السلة؟')) {
                    clearCart()
                  }
                }}
                className="text-xs text-red-400 hover:text-red-600 transition-colors mt-2 flex items-center gap-1 hover:gap-2 transition-all duration-300"
              >
                <FaTrash size={10} />
                تفريغ السلة
              </button>
            </div>

            {/* ===== الفوتر ===== */}
            <div className="border-t border-primary-gold/10 p-5 flex-shrink-0 bg-white/80 backdrop-blur-sm">
              {/* التوصيل */}
              <div className="flex items-center justify-between text-sm text-primary-dark/60 mb-3">
                <span className="flex items-center gap-1">
                  <FaTruck className="text-primary-gold" />
                  رسوم التوصيل
                </span>
                <span>حسب الموقع</span>
              </div>

              {/* الإجمالي */}
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-primary-gold/10">
                <div>
                  <span className="text-primary-dark/60 text-sm">الإجمالي</span>
                  <p className="text-xs text-primary-dark/40">{totalItems} منتجات</p>
                </div>
                <span className="text-2xl font-bold text-primary-terracotta">
                  {totalPrice} ج
                </span>
              </div>

              {/* أزرار */}
              <div className="flex gap-3">
                <button
                  onClick={handleGoToCart}
                  className="flex-1 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:scale-[1.02]"
                >
                  <span className="text-sm">عرض السلة</span>
                  <FaArrowRight className="text-sm" />
                </button>
                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="flex-1 bg-primary-green hover:bg-primary-terracotta text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02]"
                >
                  <FaCreditCard className="text-sm" />
                  <span className="text-sm">دفع</span>
                </Link>
              </div>

              {/* عروض */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 bg-gradient-to-r from-primary-gold/10 to-primary-terracotta/10 rounded-xl p-3 text-center border border-primary-gold/10"
              >
                <p className="text-xs text-primary-dark/60 flex items-center justify-center gap-2">
                  <FaGift className="text-primary-gold" />
                  استخدم كود <span className="font-bold text-primary-gold">SOFRA20</span> للخصم
                  <FaStar className="text-yellow-400" size={12} />
                </p>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default CartSidebar