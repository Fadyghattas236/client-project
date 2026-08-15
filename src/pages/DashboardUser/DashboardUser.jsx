/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/immutability */
/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
// src/pages/DashboardUser/DashboardUser.jsx
import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FaUser, FaShoppingBag, FaHeart, FaStar, FaMapMarkerAlt,
  FaPhone, FaEnvelope, FaEdit, FaSave, FaTimes,
  FaBars, FaCog, FaSignOutAlt, FaBell, FaTruck,
  FaClock, FaCheckCircle, FaTimesCircle, FaBox,
  FaCreditCard, FaGift, FaTags, FaPercent,
  FaHistory, FaWallet, FaChartLine, FaThumbsUp,
  FaShare, FaPrint, FaDownload, FaFilter,
  FaSearch, FaChevronDown, FaChevronUp,
  FaHome, FaUtensils, FaStore, FaList, FaEye,
  FaArrowLeft, FaArrowRight, FaSpinner,
  FaExclamationTriangle, FaInfoCircle, FaQuestionCircle,
  FaCamera
} from 'react-icons/fa'
import { FiSettings } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../contexts/CartContext'
import FadeIn from '../../components/animations/FadeIn'
import {
  getUserOrders,
  getUserFavorites,
  getUserReviews,
  getUserCoupons,
  getUserLoyaltyPoints,
  addReview,
  toggleFavorite,
  updateUserProfile,
  getNotifications,
  markNotificationRead,
  getUserStats
} from '../../api/firestore'
import { uploadImageToCloudinary } from '../../api/cloudinary'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../api/firebase'

const DashboardUser = () => {
  const { user } = useAuth()
  const { totalItems } = useCart()
  
  // ===== حالة التبويبات =====
  const [activeTab, setActiveTab] = useState('overview')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  
  // ===== بيانات المستخدم من Firestore =====
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    joinDate: '',
    avatar: null,
    bio: ''
  })

  // ===== بيانات إحصائيات المستخدم =====
  const [userStats, setUserStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    totalReviews: 0,
    totalFavorites: 0,
    loyaltyPoints: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    cancelledOrders: 0,
    averageRating: 0,
    mostOrderedKitchen: '',
    favoriteMeal: '',
    memberSince: '',
    tier: 'فضي'
  })

  // ===== بيانات الطلبات =====
  const [orders, setOrders] = useState([])

  // ===== بيانات المفضلة =====
  const [favorites, setFavorites] = useState([])

  // ===== بيانات التقييمات =====
  const [reviews, setReviews] = useState([])

  // ===== بيانات الإشعارات =====
  const [notifications, setNotifications] = useState([])

  // ===== بيانات الكوبونات =====
  const [coupons, setCoupons] = useState([])

  // ===== بيانات نقاط الولاء =====
  const [loyaltyHistory, setLoyaltyHistory] = useState([])

  // ===== جلب البيانات من Firestore =====
  const fetchAllData = useCallback(async () => {
    if (!user) {
      setLoading(false)
      return
    }
    
    setLoading(true)
    
    try {
      // جلب بيانات المستخدم من Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid))
      if (userDoc.exists()) {
        const data = userDoc.data()
        setUserData({
          name: data.name || user.displayName || '',
          email: data.email || user.email || '',
          phone: data.phone || '',
          address: data.address || '',
          joinDate: data.createdAt?.toDate?.().toISOString() || user.metadata?.creationTime || '',
          avatar: data.avatar || user.photoURL || null,
          bio: data.bio || ''
        })
      } else {
        setUserData({
          name: user.displayName || '',
          email: user.email || '',
          phone: user.phoneNumber || '',
          address: '',
          joinDate: user.metadata?.creationTime || '',
          avatar: user.photoURL || null,
          bio: ''
        })
      }

      // جلب إحصائيات المستخدم
      const statsRes = await getUserStats(user.uid)
      if (statsRes.success) {
        setUserStats(statsRes.data)
      }

      // جلب الطلبات
      const ordersRes = await getUserOrders(user.uid)
      if (ordersRes.success) {
        setOrders(ordersRes.data)
      }

      // جلب المفضلة
      const favRes = await getUserFavorites(user.uid)
      if (favRes.success) {
        setFavorites(favRes.data)
      }

      // جلب التقييمات
      const reviewsRes = await getUserReviews(user.uid)
      if (reviewsRes.success) {
        setReviews(reviewsRes.data)
      }

      // جلب الإشعارات
      const notifRes = await getNotifications(user.uid)
      if (notifRes.success) {
        setNotifications(notifRes.data)
      }

      // جلب الكوبونات
      const couponRes = await getUserCoupons(user.uid)
      if (couponRes.success) {
        setCoupons(couponRes.data)
      }

      // جلب نقاط الولاء
      const loyaltyRes = await getUserLoyaltyPoints(user.uid)
      if (loyaltyRes.success) {
        setLoyaltyHistory(loyaltyRes.data)
      }

    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    fetchAllData()
  }, [fetchAllData])

  // ===== كشف حجم الشاشة =====
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (mobile) {
        setIsSidebarOpen(false)
      } else {
        setIsSidebarOpen(true)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // ===== رفع صورة البروفايل =====
  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setIsUploading(true)
    try {
      const result = await uploadImageToCloudinary(file)
      if (result.success) {
        await updateUserProfile(user.uid, { avatar: result.url })
        setUserData({ ...userData, avatar: result.url })
        alert('✅ تم تحديث الصورة بنجاح')
      } else {
        alert('❌ فشل رفع الصورة')
      }
    } catch (error) {
      console.error('Error uploading avatar:', error)
      alert('❌ حدث خطأ أثناء رفع الصورة')
    } finally {
      setIsUploading(false)
    }
  }

  // ===== تحديث الملف الشخصي =====
  const handleUpdateProfile = async () => {
    const result = await updateUserProfile(user.uid, {
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      address: userData.address
    })
    if (result.success) {
      setIsEditing(false)
      alert('✅ تم حفظ التغييرات بنجاح')
      // تحديث البيانات
      await fetchAllData()
    } else {
      alert('❌ فشل حفظ التغييرات')
    }
  }

  // ===== إضافة تقييم =====
  const handleAddReview = async (reviewData) => {
    const result = await addReview({
      ...reviewData,
      userId: user.uid,
      userName: userData.name,
      date: new Date().toISOString().split('T')[0]
    })
    
    if (result.success) {
      await fetchAllData()
      alert('✅ تم إضافة التقييم بنجاح')
    }
  }

  // ===== تبديل المفضلة =====
  const handleToggleFavorite = async (mealId) => {
    const result = await toggleFavorite(user.uid, mealId)
    if (result.success) {
      await fetchAllData()
    }
  }

  // ===== تحديد إشعار كمقروء =====
  const handleMarkNotificationRead = async (notifId) => {
    const result = await markNotificationRead(user.uid, notifId)
    if (result.success) {
      const notifRes = await getNotifications(user.uid)
      if (notifRes.success) {
        setNotifications(notifRes.data)
      }
    }
  }

  // ===== حالة الحالات =====
  const getStatusBadge = useCallback((status) => {
    const statusMap = {
      pending: { label: 'قيد الانتظار', color: 'bg-yellow-500' },
      preparing: { label: 'جاري التحضير', color: 'bg-blue-500' },
      delivering: { label: 'في الطريق', color: 'bg-purple-500' },
      delivered: { label: 'تم التوصيل', color: 'bg-green-500' },
      cancelled: { label: 'ملغي', color: 'bg-red-500' },
    }
    return statusMap[status] || { label: status || 'غير معروف', color: 'bg-gray-500' }
  }, [])

  // ===== التبويبات =====
  const tabs = [
    { id: 'overview', icon: FaChartLine, label: 'نظرة عامة' },
    { id: 'orders', icon: FaShoppingBag, label: 'طلباتي' },
    { id: 'favorites', icon: FaHeart, label: 'المفضلة' },
    { id: 'reviews', icon: FaStar, label: 'تقييماتي' },
    { id: 'notifications', icon: FaBell, label: 'الإشعارات' },
    { id: 'coupons', icon: FaTags, label: 'الكوبونات' },
    { id: 'loyalty', icon: FaWallet, label: 'نقاط الولاء' },
    { id: 'profile', icon: FaUser, label: 'الملف الشخصي' },
  ]

  // ===== عرض المحتوى =====
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-[60vh]">
          <FaSpinner className="text-primary-gold text-4xl animate-spin" />
        </div>
      )
    }

    switch(activeTab) {
      case 'overview': return renderOverview()
      case 'orders': return renderOrders()
      case 'favorites': return renderFavorites()
      case 'reviews': return renderReviews()
      case 'notifications': return renderNotifications()
      case 'coupons': return renderCoupons()
      case 'loyalty': return renderLoyalty()
      case 'profile': return renderProfile()
      default: return renderOverview()
    }
  }, [activeTab, loading])

  // ===== نظرة عامة =====
  const renderOverview = useCallback(() => (
    <div className="space-y-6">
      {/* بطاقة الترحيب */}
      <div className="bg-gradient-to-br from-primary-gold/20 to-primary-terracotta/20 rounded-2xl p-6 border border-primary-gold/30">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-primary-dark">مرحباً، {userData.name || 'مستخدم'} 👋</h2>
            <p className="text-primary-dark/60 mt-1">مرحباً بعودتك! تفضل بتصفح أحدث العروض والطلبات</p>
          </div>
          <div className="bg-primary-gold/30 px-4 py-2 rounded-full">
            <span className="text-sm font-bold text-primary-dark">عضوية {userStats.tier || 'فضي'}</span>
          </div>
        </div>
      </div>

      {/* الإحصائيات السريعة */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: FaShoppingBag, label: 'الطلبات', value: userStats.totalOrders || 0, color: 'from-blue-500 to-blue-600' },
          { icon: FaHeart, label: 'المفضلة', value: userStats.totalFavorites || 0, color: 'from-red-500 to-red-600' },
          { icon: FaStar, label: 'التقييمات', value: userStats.totalReviews || 0, color: 'from-yellow-500 to-yellow-600' },
          { icon: FaWallet, label: 'نقاط الولاء', value: userStats.loyaltyPoints || 0, color: 'from-green-500 to-green-600' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-4 text-white shadow-lg`}
          >
            <div className="flex items-center justify-between">
              <stat.icon className="text-2xl opacity-50" />
              <span className="text-xl font-bold">{stat.value}</span>
            </div>
            <p className="text-xs opacity-80 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* آخر الطلبات */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-primary-dark mb-4">آخر الطلبات</h3>
          <div className="space-y-3">
            {orders && orders.length > 0 ? (
              orders.slice(0, 3).map((order) => (
                <div key={order.id} className="flex items-center gap-3 p-2 hover:bg-primary-cream rounded-xl transition-all">
                  <div className={`w-8 h-8 rounded-full ${getStatusBadge(order.status).color} flex items-center justify-center text-white text-xs`}>
                    <FaBox size={12} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-primary-dark">{order.kitchen || 'مطبخ'}</p>
                    <p className="text-xs text-primary-dark/40">{order.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary-terracotta">{order.total || 0} ج</p>
                    <p className="text-xs text-primary-dark/40">{order.date || ''}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-primary-dark/40 py-4">لا توجد طلبات حالياً</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-primary-dark mb-4">نقاط الولاء</h3>
          <div className="text-center py-4">
            <div className="text-4xl font-bold text-primary-gold">{userStats.loyaltyPoints || 0}</div>
            <p className="text-sm text-primary-dark/60">نقطة ولاء</p>
            <div className="w-full bg-primary-cream rounded-full h-2 mt-3">
              <div className="bg-primary-gold rounded-full h-2" style={{ width: `${Math.min(((userStats.loyaltyPoints || 0) / 500) * 100, 100)}%` }} />
            </div>
            <p className="text-xs text-primary-dark/40 mt-2">500 نقطة لخصم 10%</p>
          </div>
          <div className="flex gap-2">
            {loyaltyHistory && loyaltyHistory.slice(0, 2).map((item, index) => (
              <div key={index} className="flex-1 bg-primary-cream/50 rounded-lg p-2 text-center">
                <p className="text-xs text-primary-dark/60">{item.action || ''}</p>
                <p className="text-sm font-bold text-primary-gold">+{item.points || 0}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* المطبخ المفضل والوجبة المفضلة */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary-gold/20 rounded-full flex items-center justify-center text-primary-gold">
            <FaStore />
          </div>
          <div>
            <p className="text-sm text-primary-dark/60">المطبخ المفضل</p>
            <p className="font-bold text-primary-dark">{userStats.mostOrderedKitchen || 'لا يوجد'}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary-gold/20 rounded-full flex items-center justify-center text-primary-gold">
            <FaUtensils />
          </div>
          <div>
            <p className="text-sm text-primary-dark/60">الوجبة المفضلة</p>
            <p className="font-bold text-primary-dark">{userStats.favoriteMeal || 'لا يوجد'}</p>
          </div>
        </div>
      </div>

      {/* كوبونات متاحة */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-primary-dark mb-4 flex items-center gap-2">
          <FaTags className="text-primary-gold" />
          الكوبونات المتاحة
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {coupons && coupons.filter(c => !c.used).slice(0, 3).map((coupon) => (
            <div key={coupon.id} className="bg-gradient-to-br from-primary-gold/10 to-primary-terracotta/10 rounded-xl p-3 border border-primary-gold/20 text-center">
              <p className="font-bold text-primary-dark text-lg">{coupon.code}</p>
              <p className="text-sm text-primary-terracotta font-bold">{coupon.discount}% خصم</p>
              <p className="text-xs text-primary-dark/40">ينتهي: {coupon.expires}</p>
            </div>
          ))}
          {(!coupons || coupons.filter(c => !c.used).length === 0) && (
            <p className="text-center text-primary-dark/40 col-span-3 py-4">لا توجد كوبونات متاحة حالياً</p>
          )}
        </div>
      </div>
    </div>
  ), [userData, userStats, orders, loyaltyHistory, coupons, getStatusBadge])

  // ===== الطلبات =====
  const renderOrders = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-primary-gold/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">طلباتي</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{orders ? orders.length : 0} طلب</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="بحث..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="p-2 pr-10 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none text-sm"
            />
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-dark/30" />
          </div>
          <button className="p-2 rounded-xl border border-primary-gold/20 hover:bg-primary-cream transition-colors">
            <FaFilter className="text-primary-dark/60" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-primary-cream/50">
            <tr>
              {['رقم الطلب', 'المطبخ', 'المنتجات', 'الإجمالي', 'الحالة', 'التاريخ', ''].map((header) => (
                <th key={header} className="px-6 py-3 text-right text-sm font-bold text-primary-dark/60">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders && orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order.id} className="border-b border-primary-gold/5 hover:bg-primary-cream/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-primary-dark">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-primary-dark/70">{order.kitchen || ''}</td>
                  <td className="px-6 py-4 text-sm text-primary-dark/70">{order.items || 0}</td>
                  <td className="px-6 py-4 text-sm font-bold text-primary-terracotta">{order.total || 0} ج</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getStatusBadge(order.status).color}`}>
                      {getStatusBadge(order.status).label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-primary-dark/40">{order.date || ''}</td>
                  <td className="px-6 py-4">
                    <button className="p-2 rounded-full hover:bg-primary-cream transition-colors">
                      <FaEye className="text-primary-dark/40" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-8 text-primary-dark/40">
                  لا توجد طلبات حتى الآن
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  ), [orders, searchQuery, getStatusBadge])

  // ===== المفضلة =====
  const renderFavorites = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">المفضلة</h3>
        <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{favorites ? favorites.length : 0} منتج</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favorites && favorites.length > 0 ? (
          favorites.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.02 }}
              className="bg-primary-cream/30 rounded-2xl p-4 border border-primary-gold/10 hover:border-primary-gold transition-all"
            >
              <div className="relative h-32 rounded-xl overflow-hidden">
                <img src={item.image || '/images/default-meal.jpg'} alt={item.name} className="w-full h-full object-cover" />
                <button 
                  onClick={() => handleToggleFavorite(item.mealId || item.id)}
                  className="absolute top-2 right-2 p-2 bg-white/90 rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all"
                >
                  <FaHeart />
                </button>
              </div>
              <div className="mt-3">
                <h4 className="font-bold text-primary-dark">{item.name}</h4>
                <p className="text-sm text-primary-dark/60">{item.kitchen}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-bold text-primary-terracotta">{item.price} ج</span>
                  <span className="flex items-center gap-1 text-sm">
                    <FaStar className="text-yellow-400" /> {item.rating || 0}
                  </span>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-primary-dark/40 col-span-3 py-8">لا توجد منتجات في المفضلة</p>
        )}
      </div>
    </div>
  ), [favorites, handleToggleFavorite])

  // ===== التقييمات =====
  const renderReviews = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">تقييماتي</h3>
        <div className="flex items-center gap-2">
          <FaStar className="text-yellow-400" />
          <span className="font-bold text-primary-dark">{userStats.averageRating || 0}</span>
          <span className="text-primary-dark/40">/ 5</span>
        </div>
      </div>

      <div className="space-y-4">
        {reviews && reviews.length > 0 ? (
          reviews.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-primary-cream/30 rounded-2xl p-4 border border-primary-gold/10"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold text-primary-dark">{review.kitchen}</p>
                  <p className="text-sm text-primary-dark/60">{review.meal}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'} size={14} />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-primary-dark/40">{review.date}</span>
              </div>
              <p className="text-primary-dark/70 mt-2">{review.comment}</p>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-primary-dark/40 py-8">لا توجد تقييمات حالياً</p>
        )}
      </div>
    </div>
  ), [reviews, userStats.averageRating])

  // ===== الإشعارات =====
  const renderNotifications = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">الإشعارات</h3>
        <button 
          onClick={() => notifications && notifications.forEach(n => !n.read && handleMarkNotificationRead(n.id))}
          className="text-sm text-primary-gold hover:text-primary-gold/70 transition-colors"
        >
          تحديد الكل كمقروء
        </button>
      </div>

      <div className="space-y-3">
        {notifications && notifications.length > 0 ? (
          notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl transition-all hover:bg-primary-cream/50 ${!notif.read ? 'bg-primary-cream/30 border border-primary-gold/20' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-1 ${notif.color || 'text-primary-gold'}`}>
                  <FaInfoCircle size={20} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-primary-dark">{notif.title}</p>
                  <p className="text-sm text-primary-dark/60">{notif.message}</p>
                  <p className="text-xs text-primary-dark/40 mt-1">{notif.time}</p>
                </div>
                {!notif.read && (
                  <button 
                    onClick={() => handleMarkNotificationRead(notif.id)}
                    className="w-2 h-2 bg-primary-gold rounded-full mt-2 hover:scale-150 transition-transform"
                  />
                )}
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-primary-dark/40 py-8">لا توجد إشعارات</p>
        )}
      </div>
    </div>
  ), [notifications, handleMarkNotificationRead])

  // ===== الكوبونات =====
  const renderCoupons = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">الكوبونات</h3>
        <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">
          {coupons ? coupons.filter(c => !c.used).length : 0} متاحة
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coupons && coupons.length > 0 ? (
          coupons.map((coupon) => (
            <motion.div
              key={coupon.id}
              whileHover={{ scale: 1.02 }}
              className={`rounded-2xl p-4 border ${coupon.used ? 'bg-gray-50 border-gray-200' : 'bg-gradient-to-br from-primary-gold/10 to-primary-terracotta/10 border-primary-gold/30'}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-primary-dark">{coupon.code}</p>
                  <p className="text-sm text-primary-terracotta font-bold">
                    {typeof coupon.discount === 'number' ? `${coupon.discount}% خصم` : coupon.discount}
                  </p>
                  <p className="text-xs text-primary-dark/40">ينتهي: {coupon.expires}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${coupon.used ? 'bg-gray-200 text-gray-500' : 'bg-primary-gold text-primary-dark'}`}>
                  {coupon.used ? 'مستخدم' : 'متاح'}
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-primary-dark/40 col-span-2 py-8">لا توجد كوبونات</p>
        )}
      </div>
    </div>
  ), [coupons])

  // ===== نقاط الولاء =====
  const renderLoyalty = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-xl font-bold text-primary-dark">نقاط الولاء</h3>
        <div className="bg-primary-gold/20 px-4 py-2 rounded-full">
          <span className="text-sm font-bold text-primary-dark">{userStats.loyaltyPoints || 0} نقطة</span>
        </div>
      </div>

      <div className="bg-primary-cream rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-primary-dark/60">التقدم نحو الخصم التالي</span>
          <span className="text-sm font-bold text-primary-dark">{Math.min(((userStats.loyaltyPoints || 0) / 500) * 100, 100)}%</span>
        </div>
        <div className="w-full bg-white rounded-full h-3">
          <div className="bg-primary-gold rounded-full h-3" style={{ width: `${Math.min(((userStats.loyaltyPoints || 0) / 500) * 100, 100)}%` }} />
        </div>
        <p className="text-xs text-primary-dark/40 mt-2">500 نقطة لخصم 10% (نقص {Math.max(500 - (userStats.loyaltyPoints || 0), 0)} نقطة)</p>
      </div>

      <div>
        <h4 className="font-bold text-primary-dark mb-4">سجل النقاط</h4>
        <div className="space-y-3">
          {loyaltyHistory && loyaltyHistory.length > 0 ? (
            loyaltyHistory.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-primary-dark">{item.action}</p>
                  <p className="text-xs text-primary-dark/40">{item.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary-gold">+{item.points}</p>
                  <p className="text-xs text-primary-dark/40">المجموع: {item.total}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-primary-dark/40 py-4">لا يوجد سجل للنقاط</p>
          )}
        </div>
      </div>
    </div>
  ), [userStats.loyaltyPoints, loyaltyHistory])

  // ===== الملف الشخصي =====
  const renderProfile = useCallback(() => {
    const handleSave = async () => {
      await handleUpdateProfile()
    }

    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-primary-dark">الملف الشخصي</h3>
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2"
          >
            {isEditing ? <FaSave /> : <FaEdit />}
            {isEditing ? 'حفظ' : 'تعديل'}
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-32 h-32 rounded-full bg-primary-gold/20 flex items-center justify-center overflow-hidden relative group">
            {userData.avatar ? (
              <img src={userData.avatar} alt={userData.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-5xl font-bold text-primary-gold">{userData.name?.[0] || 'م'}</span>
            )}
            {isEditing && (
              <label className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                {isUploading ? (
                  <FaSpinner className="text-white text-2xl animate-spin" />
                ) : (
                  <FaCamera className="text-white text-2xl" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarUpload}
                />
              </label>
            )}
          </div>
          <div className="flex-1 space-y-3 w-full">
            {isEditing ? (
              <>
                <div>
                  <label className="text-sm text-primary-dark/60">الاسم</label>
                  <input
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                    className="w-full p-2 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-primary-dark/60">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                    className="w-full p-2 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-primary-dark/60">رقم الهاتف</label>
                  <input
                    type="tel"
                    value={userData.phone}
                    onChange={(e) => setUserData({...userData, phone: e.target.value})}
                    className="w-full p-2 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-primary-dark/60">العنوان</label>
                  <textarea
                    value={userData.address}
                    onChange={(e) => setUserData({...userData, address: e.target.value})}
                    className="w-full p-2 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none resize-none h-16"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <FaUser className="text-primary-gold" />
                  <span className="text-primary-dark">{userData.name || 'غير محدد'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaEnvelope className="text-primary-gold" />
                  <span className="text-primary-dark">{userData.email || 'غير محدد'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaPhone className="text-primary-gold" />
                  <span className="text-primary-dark">{userData.phone || 'غير محدد'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-primary-terracotta" />
                  <span className="text-primary-dark">{userData.address || 'غير محدد'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaClock className="text-primary-gold" />
                  <span className="text-primary-dark">عضو منذ {userData.joinDate ? new Date(userData.joinDate).toLocaleDateString('ar-EG') : 'غير محدد'}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    )
  }, [userData, isEditing, isUploading, handleUpdateProfile, handleAvatarUpload])

  return (
    <div className="min-h-screen bg-primary-cream">
      {/* ===== هيدر الموبايل ===== */}
      <header className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-50 md:hidden">
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-xl hover:bg-primary-cream transition-colors">
          <FaBars className="text-primary-dark" size={22} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-gold flex items-center justify-center text-primary-dark font-bold text-sm">
            {userData.name?.[0] || 'م'}
          </div>
          <h1 className="text-lg font-bold text-primary-dark">{tabs.find(t => t.id === activeTab)?.label || 'نظرة عامة'}</h1>
        </div>
        <button className="relative p-2 rounded-xl hover:bg-primary-cream transition-colors">
          <FaBell className="text-primary-dark/60" size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        </button>
      </header>

      <div className="flex flex-col md:flex-row">
        {/* ===== Sidebar ===== */}
        <AnimatePresence mode="wait">
          {isSidebarOpen && (
            <motion.div
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-72 h-full bg-gradient-to-b from-primary-dark to-primary-dark/95 text-white shadow-2xl flex flex-col flex-shrink-0 overflow-y-auto"
            >
              <div className="p-6 border-b border-white/10 hidden md:flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-gold rounded-xl flex items-center justify-center text-primary-dark font-bold text-xl">
                    م
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">ماي سفرة</h2>
                    <p className="text-xs text-white/50">لوحة المستخدم</p>
                  </div>
                </Link>
              </div>

              <div className="md:hidden p-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-gold rounded-xl flex items-center justify-center text-primary-dark font-bold text-sm">م</div>
                  <h2 className="text-lg font-bold">ماي سفرة</h2>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="text-white/50 hover:text-white transition-colors p-2">
                  <FaTimes size={20} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); if (window.innerWidth < 768) setIsSidebarOpen(false) }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id ? 'bg-primary-gold text-primary-dark font-bold shadow-lg' : 'hover:bg-white/10 text-white/70 hover:text-white'
                    }`}
                  >
                    <tab.icon size={18} />
                    <span className="text-sm">{tab.label}</span>
                    {activeTab === tab.id && <motion.div layoutId="activeTab" className="mr-auto w-1 h-6 bg-primary-gold rounded-full" />}
                  </button>
                ))}
              </nav>

              <div className="p-4 border-t border-white/10">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/20 text-white/70 hover:text-red-400 transition-all duration-300">
                  <FaSignOutAlt size={18} />
                  <span className="text-sm">تسجيل الخروج</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== المحتوى ===== */}
        <div className="flex-1 flex flex-col min-h-screen">
          <header className="bg-white shadow-sm p-4 items-center justify-between sticky top-0 z-40 hidden md:flex">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-xl hover:bg-primary-cream transition-colors">
                <FaBars className="text-primary-dark" size={20} />
              </button>
              <h1 className="text-xl font-bold text-primary-dark">{tabs.find(t => t.id === activeTab)?.label || 'نظرة عامة'}</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-xl hover:bg-primary-cream transition-colors">
                <FaBell className="text-primary-dark/60" size={20} />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {notifications ? notifications.filter(n => !n.read).length : 0}
                </span>
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-gold flex items-center justify-center text-primary-dark font-bold">
                  {userData.name?.[0] || 'م'}
                </div>
                <div>
                  <p className="text-sm font-bold text-primary-dark">{userData.name || 'مستخدم'}</p>
                  <p className="text-xs text-primary-dark/40">عميل {userStats.tier || 'فضي'}</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-y-auto">
            <FadeIn>{renderContent()}</FadeIn>
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardUser