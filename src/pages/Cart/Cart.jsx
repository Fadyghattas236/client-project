/* eslint-disable no-unused-vars */
// src/pages/Cart/Cart.jsx
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaTrash, FaPlus, FaMinus, FaShoppingCart, 
  FaArrowLeft, FaArrowRight, FaTruck, 
  FaCreditCard, FaTag, FaGift, 
  FaPercent, FaTimes, FaCheckCircle,
  FaUtensils, FaClock, FaMapMarkerAlt
} from 'react-icons/fa'
import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'
import FadeIn from '../../components/animations/FadeIn'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  
  // ===== حالة الكوبون =====
  const [couponCode, setCouponCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState('')
  
  // ===== حالة التوصيل =====
  const [deliveryFee, setDeliveryFee] = useState(15)
  const [selectedDelivery, setSelectedDelivery] = useState('standard')
  
  // ===== حالة العنصر المحذوف =====
  const [removingItemId, setRemovingItemId] = useState(null)

  // ===== كوبونات خصم =====
  const coupons = {
    'SOFRA20': { discount: 20, description: 'خصم 20% على أول طلب' },
    'SOFRA10': { discount: 10, description: 'خصم 10% على الطلبات فوق 100 ج' },
    'FREEDEL': { discount: 0, description: 'توصيل مجاني', freeDelivery: true }
  }

  // ===== تطبيق الكوبون =====
  const applyCoupon = () => {
    const coupon = coupons[couponCode.toUpperCase()]
    if (coupon) {
      if (coupon.freeDelivery) {
        setDeliveryFee(0)
        setDiscount(0)
        setCouponApplied(true)
        setCouponError('')
      } else {
        setDiscount(coupon.discount)
        setCouponApplied(true)
        setCouponError('')
      }
    } else {
      setCouponError('كوبون غير صحيح')
      setCouponApplied(false)
    }
  }

  // ===== حساب الإجمالي =====
  const calculateTotal = () => {
    let total = totalPrice
    if (discount > 0) {
      total = total - (total * discount / 100)
    }
    if (deliveryFee > 0) {
      total += deliveryFee
    }
    return total
  }

  // ===== حذف منتج مع أنيميشن =====
  const handleRemove = (id) => {
    setRemovingItemId(id)
    setTimeout(() => {
      removeFromCart(id)
      setRemovingItemId(null)
    }, 300)
  }

  // ===== الفارغ =====
  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center py-20"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-32 h-32 mx-auto bg-primary-cream rounded-full flex items-center justify-center mb-6"
        >
          <FaShoppingCart className="text-5xl text-primary-dark/30" />
        </motion.div>
        <h2 className="text-3xl font-bold text-primary-dark mb-3">سلة فارغة</h2>
        <p className="text-primary-dark/60 mb-8">لم تقم بإضافة أي منتجات إلى سلة التسوق بعد</p>
        <Link to="/kitchens">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-green hover:bg-primary-terracotta text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
          >
            <FaArrowLeft />
            تصفح المطابخ
          </motion.button>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* ===== العنوان ===== */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary-dark">سلة التسوق</h1>
          <p className="text-primary-dark/60 mt-1">{totalItems} منتجات في السلة</p>
        </div>
        <Link to="/kitchens">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-primary-green hover:text-primary-terracotta transition-colors font-medium inline-flex items-center gap-2"
          >
            <FaArrowLeft />
            متابعة التسوق
          </motion.button>
        </Link>
      </div>

      {/* ===== المحتوى ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
{/* ===== قائمة المنتجات ===== */}
<div className="lg:col-span-2 space-y-4">
  {cart.map((item, index) => {
    // ✅ حساب سعر المنتج
    const itemPrice = item.itemPrice || item.basePrice || 0
    const totalItemPrice = item.price || (itemPrice * item.quantity)

    return (
      <FadeIn key={item.uniqueId || index} delay={index * 0.05} direction="up">
        <motion.div
          layout
          initial={{ opacity: 1, scale: 1 }}
          animate={{ 
            opacity: removingItemId === item.uniqueId ? 0 : 1,
            scale: removingItemId === item.uniqueId ? 0.8 : 1,
            height: removingItemId === item.uniqueId ? 0 : 'auto'
          }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-4 flex flex-col sm:flex-row gap-4 relative"
        >
          {/* صورة المنتج */}
          <div className="w-full sm:w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-primary-cream">
            <img 
              src={item.image || '/images/default-meal.jpg'} 
              alt={item.name} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* معلومات المنتج */}
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-primary-dark">{item.name}</h3>
                <p className="text-sm text-primary-dark/60">
                  {item.kitchen || 'مطبخ'} 
                </p>
                
                {/* ✅ تفاصيل المقاس والإضافات */}
                <div className="space-y-1 mt-1">
                  {item.sizeName && (
                    <p className="text-xs text-primary-dark/70">
                      📏 المقاس: {item.sizeName}
                    </p>
                  )}
                  
                  {/* ✅ الإضافات */}
                  {item.addonsList && item.addonsList.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.addonsList.map((addon, i) => (
                        <span key={i} className="text-xs bg-primary-cream text-primary-dark/70 px-2 py-0.5 rounded-full">
                          +{addon.name} ({addon.price} ج)
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {/* ✅ مستوى الشطة والملح */}
                  <div className="flex gap-2 text-xs text-primary-dark/60">
                    {item.spiceName && <span>🌶️ {item.spiceName}</span>}
                    {item.saltName && <span>🧂 {item.saltName}</span>}
                  </div>
                  
                  {/* ✅ ملاحظات خاصة */}
                  {item.specialInstructions && (
                    <p className="text-xs text-primary-dark/50 italic">"{item.specialInstructions}"</p>
                  )}
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-bold text-primary-terracotta">{totalItemPrice} ج</p>
                <p className="text-xs text-primary-dark/40">{item.quantity} × {itemPrice} ج</p>
              </div>
            </div>

            {/* التحكم في الكمية */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.uniqueId, item.quantity - 1)}
                  className="w-8 h-8 rounded-full bg-primary-cream hover:bg-primary-gold/20 transition-colors flex items-center justify-center"
                >
                  <FaMinus size={12} />
                </button>
                <span className="w-8 text-center font-bold text-primary-dark">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.uniqueId, item.quantity + 1)}
                  className="w-8 h-8 rounded-full bg-primary-cream hover:bg-primary-gold/20 transition-colors flex items-center justify-center"
                >
                  <FaPlus size={12} />
                </button>
              </div>
              <button
                onClick={() => handleRemove(item.uniqueId)}
                className="text-red-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-full"
              >
                <FaTrash size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </FadeIn>
    )
  })}

  {/* زر تفريغ السلة */}
  <button
    onClick={() => {
      if (window.confirm('هل أنت متأكد من تفريغ السلة؟')) {
        clearCart()
      }
    }}
    className="text-sm text-red-400 hover:text-red-600 transition-colors"
  >
    تفريغ السلة
  </button>
</div>

        {/* ===== ملخص الطلب ===== */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 space-y-4">
            <h2 className="text-xl font-bold text-primary-dark mb-4">ملخص الطلب</h2>

            {/* عدد المنتجات */}
            <div className="flex justify-between text-primary-dark/70">
              <span>المنتجات ({totalItems})</span>
              <span>{totalPrice} ج</span>
            </div>

            {/* خيارات التوصيل */}
            <div className="border-t border-primary-gold/10 pt-4">
              <h4 className="font-medium text-primary-dark mb-2">طريقة التوصيل</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm text-primary-dark/70 cursor-pointer">
                  <input
                    type="radio"
                    name="delivery"
                    value="standard"
                    checked={selectedDelivery === 'standard'}
                    onChange={() => {
                      setSelectedDelivery('standard')
                      setDeliveryFee(15)
                    }}
                    className="accent-primary-gold"
                  />
                  توصيل عادي - 15 ج
                </label>
                <label className="flex items-center gap-2 text-sm text-primary-dark/70 cursor-pointer">
                  <input
                    type="radio"
                    name="delivery"
                    value="express"
                    checked={selectedDelivery === 'express'}
                    onChange={() => {
                      setSelectedDelivery('express')
                      setDeliveryFee(25)
                    }}
                    className="accent-primary-gold"
                  />
                  توصيل سريع - 25 ج
                </label>
                <label className="flex items-center gap-2 text-sm text-primary-dark/70 cursor-pointer">
                  <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={selectedDelivery === 'pickup'}
                    onChange={() => {
                      setSelectedDelivery('pickup')
                      setDeliveryFee(0)
                    }}
                    className="accent-primary-gold"
                  />
                  استلام شخصي - مجاني
                </label>
              </div>
            </div>

            {/* كود الخصم */}
            <div className="border-t border-primary-gold/10 pt-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="كود الخصم"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 p-2 rounded-xl border border-primary-dark/20 focus:border-primary-gold outline-none transition-all text-sm"
                />
                <button
                  onClick={applyCoupon}
                  className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 text-sm"
                >
                  تطبيق
                </button>
              </div>
              {couponError && (
                <p className="text-red-500 text-xs mt-1">{couponError}</p>
              )}
              {couponApplied && (
                <p className="text-green-500 text-xs mt-1 flex items-center gap-1">
                  <FaCheckCircle />
                  تم تطبيق الكوبون بنجاح!
                </p>
              )}
              {discount > 0 && (
                <p className="text-primary-gold text-xs mt-1">
                  خصم {discount}% على الطلب
                </p>
              )}
            </div>

            {/* الإجمالي النهائي */}
            <div className="border-t border-primary-gold/10 pt-4 space-y-2">
              <div className="flex justify-between text-primary-dark/70">
                <span>المجموع الفرعي</span>
                <span>{totalPrice} ج</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-500">
                  <span>خصم ({discount}%)</span>
                  <span>- {(totalPrice * discount / 100).toFixed(2)} ج</span>
                </div>
              )}
              <div className="flex justify-between text-primary-dark/70">
                <span>التوصيل</span>
                <span>{deliveryFee === 0 ? 'مجاني' : `${deliveryFee} ج`}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-primary-dark pt-2 border-t border-primary-gold/10">
                <span>الإجمالي</span>
                <span className="text-primary-terracotta">{calculateTotal().toFixed(2)} ج</span>
              </div>
            </div>

            {/* زر الدفع */}
            <Link to="/checkout">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary-green hover:bg-primary-terracotta text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <FaCreditCard />
                متابعة الدفع
                <FaArrowRight />
              </motion.button>
            </Link>

            {/* عروض إضافية */}
            <div className="bg-primary-cream rounded-xl p-4 text-center">
              <FaGift className="text-2xl text-primary-gold mx-auto mb-2" />
              <p className="text-sm text-primary-dark/70">اطلب الآن واستفيد من عروضنا الحصرية!</p>
              <p className="text-xs text-primary-dark/50 mt-1">كود: SOFRA20</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Cart