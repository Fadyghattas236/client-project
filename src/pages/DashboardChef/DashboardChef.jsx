/* eslint-disable no-unused-vars */
// src/pages/DashboardChef/DashboardChef.jsx
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FaUtensils, FaPlus, FaEdit, FaTrash, FaEye, FaSearch,
  FaFilter, FaDownload, FaPrint, FaCalendarAlt,
  FaSpinner, FaChevronDown, FaChevronUp,
  FaBars, FaTimes, FaCog, FaSignOutAlt, FaHome,
  FaStore, FaList, FaGift, FaTruck, FaPhone, FaEnvelope,
  FaStar, FaTags, FaPercent, FaBell, FaChartLine,
  FaBox, FaClock, FaCheckCircle, FaTimesCircle,
  FaUserPlus, FaUserMinus, FaArrowLeft, FaArrowRight,
  FaImage, FaVideo, FaInfoCircle, FaWeightHanging,
  FaRuler, FaFire, FaLeaf, FaPepperHot, FaCheese,
  FaMoneyBillWave, FaDollarSign, FaShoppingCart,
  FaTachometerAlt, FaThumbsUp, FaThumbsDown
} from 'react-icons/fa'
import { FiSettings } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'
import FadeIn from '../../components/animations/FadeIn'
import {
  getMeals,
  addMeal,
  updateMeal,
  deleteMeal,
  getOrders,
  updateOrderStatus,
  getOffers,
  addOffer,
} from '../../api/firestore'
import { uploadImageToCloudinary } from '../../api/cloudinary'

const DashboardChef = () => {
  const { user } = useAuth()
  
  // ===== حالة التبويبات =====
  const [activeTab, setActiveTab] = useState('overview')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMeal, setSelectedMeal] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [loading, setLoading] = useState(true)
  
  // ===== بيانات من Firebase =====
  const [meals, setMeals] = useState([])
  const [orders, setOrders] = useState([])
  const [offers, setOffers] = useState([])
  const [kitchenData, setKitchenData] = useState({
    id: 1,
    name: 'مطبخ أم أحمد',
    logo: '/images/logo-kitchen1.png',
    coverImage: '/images/kitchen-cover1.jpg',
    category: 'مشاوي',
    rating: 4.8,
    reviews: 120,
    location: 'شبرا - شارع مصر',
    phone: '01012345678',
    description: 'أشهى المشاوي والكباب على الفحم. مطبخنا يقدم أشهى المأكولات المنزلية بلمسة أم أحمد الخاصة.',
    chefs: [
      { name: 'الشيف أحمد', specialty: 'مشاوي وكباب', image: '/images/chef1.jpg', experience: '15 سنة' },
      { name: 'الشيف محمد', specialty: 'مأكولات بحرية', image: '/images/chef2.jpg', experience: '10 سنوات' },
    ],
    stats: {
      totalMeals: 0,
      totalOrders: 0,
      totalRevenue: 0,
      pendingOrders: 0,
      activeMeals: 0,
      inactiveMeals: 0,
    }
  })

  // ===== جلب البيانات =====
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      
      // جلب الوجبات
      const mealsRes = await getMeals(user?.uid)
      if (mealsRes.success) {
        setMeals(mealsRes.data)
        setKitchenData(prev => ({
          ...prev,
          stats: {
            ...prev.stats,
            totalMeals: mealsRes.data.length,
            activeMeals: mealsRes.data.filter(m => m.isActive).length,
            inactiveMeals: mealsRes.data.filter(m => !m.isActive).length,
          }
        }))
      }

      // جلب الطلبات
      const ordersRes = await getOrders()
      if (ordersRes.success) {
        const chefOrders = ordersRes.data.filter(o => o.kitchenId === user?.uid)
        setOrders(chefOrders)
        setKitchenData(prev => ({
          ...prev,
          stats: {
            ...prev.stats,
            totalOrders: chefOrders.length,
            pendingOrders: chefOrders.filter(o => o.status === 'pending').length,
            totalRevenue: chefOrders.reduce((sum, o) => sum + o.total, 0),
          }
        }))
      }

      // جلب العروض
      const offersRes = await getOffers()
      if (offersRes.success) {
        const chefOffers = offersRes.data.filter(o => o.kitchenId === user?.uid)
        setOffers(chefOffers)
      }

      setLoading(false)
    }

    if (user) {
      fetchData()
    }
  }, [user])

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

  // ===== إضافة وجبة =====
  const handleAddMeal = async (mealData) => {
    let imageUrl = ''
    if (mealData.imageFile) {
      const uploadResult = await uploadImageToCloudinary(mealData.imageFile)
      if (uploadResult.success) {
        imageUrl = uploadResult.url
      }
    }

    const result = await addMeal({
      ...mealData,
      image: imageUrl || mealData.image || '',
      kitchenId: user?.uid,
    })

    if (result.success) {
      const mealsRes = await getMeals(user?.uid)
      if (mealsRes.success) {
        setMeals(mealsRes.data)
        setKitchenData(prev => ({
          ...prev,
          stats: {
            ...prev.stats,
            totalMeals: mealsRes.data.length,
            activeMeals: mealsRes.data.filter(m => m.isActive).length,
            inactiveMeals: mealsRes.data.filter(m => !m.isActive).length,
          }
        }))
      }
      setShowAddModal(false)
    }
  }

  // ===== تحديث وجبة =====
  const handleUpdateMeal = async (id, data) => {
    const result = await updateMeal(id, data)
    if (result.success) {
      const mealsRes = await getMeals(user?.uid)
      if (mealsRes.success) {
        setMeals(mealsRes.data)
        setKitchenData(prev => ({
          ...prev,
          stats: {
            ...prev.stats,
            totalMeals: mealsRes.data.length,
            activeMeals: mealsRes.data.filter(m => m.isActive).length,
            inactiveMeals: mealsRes.data.filter(m => !m.isActive).length,
          }
        }))
      }
      setShowEditModal(false)
    }
  }

  // ===== حذف وجبة =====
  const handleDeleteMeal = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الوجبة؟')) {
      const result = await deleteMeal(id)
      if (result.success) {
        const mealsRes = await getMeals(user?.uid)
        if (mealsRes.success) {
          setMeals(mealsRes.data)
          setKitchenData(prev => ({
            ...prev,
            stats: {
              ...prev.stats,
              totalMeals: mealsRes.data.length,
              activeMeals: mealsRes.data.filter(m => m.isActive).length,
              inactiveMeals: mealsRes.data.filter(m => !m.isActive).length,
            }
          }))
        }
      }
    }
  }

  // ===== تحديث حالة الطلب =====
  const handleUpdateOrderStatus = async (orderId, status) => {
    const result = await updateOrderStatus(orderId, status)
    if (result.success) {
      const ordersRes = await getOrders()
      if (ordersRes.success) {
        const chefOrders = ordersRes.data.filter(o => o.kitchenId === user?.uid)
        setOrders(chefOrders)
        setKitchenData(prev => ({
          ...prev,
          stats: {
            ...prev.stats,
            totalOrders: chefOrders.length,
            pendingOrders: chefOrders.filter(o => o.status === 'pending').length,
          }
        }))
      }
    }
  }

  // ===== حالة الحالات =====
  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { label: 'قيد الانتظار', color: 'bg-yellow-500' },
      preparing: { label: 'جاري التحضير', color: 'bg-blue-500' },
      delivering: { label: 'في الطريق', color: 'bg-purple-500' },
      completed: { label: 'تم التوصيل', color: 'bg-green-500' },
      cancelled: { label: 'ملغي', color: 'bg-red-500' },
      active: { label: 'نشط', color: 'bg-green-500' },
      inactive: { label: 'غير نشط', color: 'bg-red-500' },
      ready: { label: 'جاهز', color: 'bg-green-500' },
      not_ready: { label: 'غير جاهز', color: 'bg-red-500' },
    }
    return statusMap[status] || { label: status, color: 'bg-gray-500' }
  }

  // ===== التبويبات =====
  const tabs = [
    { id: 'overview', icon: FaChartLine, label: 'نظرة عامة' },
    { id: 'meals', icon: FaUtensils, label: 'الوجبات' },
    { id: 'orders', icon: FaBox, label: 'الطلبات' },
    { id: 'offers', icon: FaTags, label: 'العروض' },
    { id: 'addons', icon: FaPlus, label: 'الإضافات' },
    { id: 'customizations', icon: FaTachometerAlt, label: 'تخصيص الوجبات' },
    { id: 'chefs', icon: FaUserPlus, label: 'الطهاة' },
    { id: 'settings', icon: FiSettings, label: 'الإعدادات' },
  ]

  // ===== عرض المحتوى =====
  const renderContent = () => {
    switch(activeTab) {
      case 'overview': return renderOverview()
      case 'meals': return renderMeals()
      case 'orders': return renderOrders()
      case 'offers': return renderOffers()
      case 'addons': return renderAddons()
      case 'customizations': return renderCustomizations()
      case 'chefs': return renderChefs()
      case 'settings': return renderSettings()
      default: return renderOverview()
    }
  }

  // ===== نظرة عامة =====
  const renderOverview = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-wrap items-center gap-6">
        <img src={kitchenData.logo} alt={kitchenData.name} className="w-20 h-20 rounded-2xl object-contain bg-primary-cream p-2" />
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-primary-dark">{kitchenData.name}</h2>
          <p className="text-primary-dark/60">{kitchenData.category} • {kitchenData.location}</p>
          <div className="flex items-center gap-4 mt-2">
            <span className="flex items-center gap-1 text-sm">
              <FaStar className="text-yellow-400" /> {kitchenData.rating} ({kitchenData.reviews} تقييم)
            </span>
            <span className="text-sm text-primary-dark/40">|</span>
            <span className="text-sm text-primary-dark/60">📞 {kitchenData.phone}</span>
          </div>
        </div>
        <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2">
          <FaEdit /> تعديل المطبخ
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: FaUtensils, label: 'الوجبات', value: kitchenData.stats.totalMeals, color: 'from-orange-500 to-orange-600' },
          { icon: FaBox, label: 'الطلبات', value: kitchenData.stats.totalOrders, color: 'from-purple-500 to-purple-600' },
          { icon: FaMoneyBillWave, label: 'الإيرادات', value: `${kitchenData.stats.totalRevenue} ج`, color: 'from-green-500 to-green-600' },
          { icon: FaClock, label: 'طلبات معلقة', value: kitchenData.stats.pendingOrders, color: 'from-yellow-500 to-yellow-600' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-lg`}
          >
            <div className="flex items-center justify-between">
              <stat.icon className="text-3xl opacity-50" />
              <span className="text-2xl font-bold">{stat.value}</span>
            </div>
            <p className="text-sm opacity-80 mt-2">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-primary-dark mb-4">حالة الوجبات</h3>
          <div className="space-y-3">
            {[
              { label: 'نشطة', count: kitchenData.stats.activeMeals, color: 'bg-green-500' },
              { label: 'غير نشطة', count: kitchenData.stats.inactiveMeals, color: 'bg-red-500' },
              { label: 'جاهزة للتوصيل', count: meals.filter(m => m.isReady).length, color: 'bg-blue-500' },
              { label: 'غير جاهزة', count: meals.filter(m => !m.isReady).length, color: 'bg-gray-500' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <span className="flex-1 text-sm text-primary-dark/70">{item.label}</span>
                <span className="font-bold text-primary-dark">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-primary-dark mb-4">أحدث الطلبات</h3>
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex items-center gap-3 p-2 hover:bg-primary-cream rounded-xl transition-all">
                <div className={`w-8 h-8 rounded-full ${getStatusBadge(order.status).color} flex items-center justify-center text-white text-xs`}>
                  <FaBox size={12} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-primary-dark">{order.customer}</p>
                  <p className="text-xs text-primary-dark/40">{order.id}</p>
                </div>
                <span className="text-xs text-primary-dark/40">{order.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  // ===== الوجبات =====
  const renderMeals = () => (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">الوجبات</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{meals.length} وجبة</span>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="بحث عن وجبة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="p-2 pr-10 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none text-sm"
            />
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-dark/30" />
          </div>
          <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2" onClick={() => setShowAddModal(true)}>
            <FaPlus /> إضافة وجبة
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {meals.map((meal) => (
          <motion.div
            key={meal.id}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all border-2 border-transparent hover:border-primary-gold/30"
          >
            <div className="relative h-48 overflow-hidden">
              <img src={meal.image || '/images/default-meal.jpg'} alt={meal.name} className="w-full h-full object-cover" />
              {meal.video && (
                <div className="absolute top-2 right-2 bg-black/50 rounded-full p-2">
                  <FaVideo className="text-white" />
                </div>
              )}
              {meal.isBestSeller && (
                <div className="absolute top-2 left-2 bg-primary-gold text-primary-dark text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <FaFire className="text-red-500" /> الأكثر طلباً
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <div className="flex items-center justify-between text-white">
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${meal.isActive ? 'bg-green-500' : 'bg-red-500'}`}>
                      {meal.isActive ? 'نشط' : 'غير نشط'}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${meal.isReady ? 'bg-blue-500' : 'bg-gray-500'}`}>
                      {meal.isReady ? 'جاهز' : 'غير جاهز'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" /> {meal.rating || 0}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4">
              <h4 className="text-xl font-bold text-primary-dark">{meal.name}</h4>
              <p className="text-sm text-primary-dark/60">{meal.category}</p>
              <p className="text-sm text-primary-dark/70 mt-2 line-clamp-2">{meal.description}</p>
              
              <div className="flex items-center gap-3 mt-3 text-sm text-primary-dark/60">
                <span>⏱️ {meal.prepTime || 'غير محدد'}</span>
                <span>🔥 {meal.calories || 0} سعرة</span>
                <span>📏 {meal.sizes?.length || 0} حجم</span>
              </div>

              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-1">
                  <FaTags className="text-primary-gold" />
                  <span className="font-bold text-primary-terracotta">{meal.basePrice || meal.price || 0} ج</span>
                  {meal.discount && (
                    <span className="text-xs text-green-500 bg-green-50 px-2 py-0.5 rounded-full">
                      -{meal.discount}%
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg hover:bg-primary-cream transition-colors" onClick={() => { setSelectedMeal(meal); setShowEditModal(true); }}>
                    <FaEdit className="text-primary-dark/40" />
                  </button>
                  <button onClick={() => handleDeleteMeal(meal.id)} className="p-2 rounded-lg hover:bg-red-50 transition-colors">
                    <FaTrash className="text-red-400" />
                  </button>
                </div>
              </div>

              {meal.offer && (
                <div className="mt-2 bg-primary-gold/10 rounded-lg px-3 py-1 text-xs text-primary-gold font-bold animate-pulse">
                  🎁 {meal.offer}
                </div>
              )}

              <div className="mt-2 flex flex-wrap gap-1">
                <span className="text-[10px] bg-primary-cream px-2 py-0.5 rounded-full text-primary-dark/70">
                  {meal.sizes?.length || 0} أحجام
                </span>
                <span className="text-[10px] bg-primary-cream px-2 py-0.5 rounded-full text-primary-dark/70">
                  {meal.addons?.length || 0} إضافات
                </span>
                <span className="text-[10px] bg-primary-cream px-2 py-0.5 rounded-full text-primary-dark/70">
                  {meal.ingredients?.length || 0} مكونات
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )

  // ===== الطلبات =====
  const renderOrders = () => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-primary-gold/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">الطلبات الواردة</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{orders.length} طلب</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-xl border border-primary-gold/20 hover:bg-primary-cream transition-colors">
            <FaFilter className="text-primary-dark/60" />
          </button>
          <button className="p-2 rounded-xl bg-primary-gold/10 hover:bg-primary-gold/20 transition-colors">
            <FaDownload className="text-primary-gold" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-primary-cream/50">
            <tr>
              {['رقم الطلب', 'العميل', 'المنتجات', 'الإجمالي', 'الحالة', 'التاريخ', ''].map((header) => (
                <th key={header} className="px-6 py-3 text-right text-sm font-bold text-primary-dark/60">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-primary-gold/5 hover:bg-primary-cream/30 transition-colors">
                <td className="px-6 py-4 text-sm font-bold text-primary-dark">{order.id}</td>
                <td className="px-6 py-4 text-sm text-primary-dark">{order.customer}</td>
                <td className="px-6 py-4 text-sm text-primary-dark/70">{order.items}</td>
                <td className="px-6 py-4 text-sm font-bold text-primary-terracotta">{order.total} ج</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getStatusBadge(order.status).color}`}>
                    {getStatusBadge(order.status).label}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-primary-dark/40">{order.date}</td>
                <td className="px-6 py-4">
                  <button className="p-2 rounded-full hover:bg-primary-cream transition-colors">
                    <FaEye className="text-primary-dark/40" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  // ===== العروض =====
  const renderOffers = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">العروض والخصومات</h3>
        <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2">
          <FaPlus /> إضافة عرض
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offers.map((offer) => (
          <motion.div
            key={offer.id}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-primary-gold/10 to-primary-terracotta/10 rounded-2xl p-4 border border-primary-gold/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-primary-dark">{offer.name}</p>
                <p className="text-sm text-primary-dark/60">خصم {offer.discount}%</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {offer.meals?.map((meal) => (
                    <span key={meal} className="text-xs bg-white px-2 py-0.5 rounded-full text-primary-dark/70">
                      {meal}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <span className={`px-2 py-1 rounded-full text-xs font-bold text-white ${offer.isActive ? 'bg-green-500' : 'bg-red-500'}`}>
                  {offer.isActive ? 'نشط' : 'غير نشط'}
                </span>
                <p className="text-xs text-primary-dark/40 mt-1">ينتهي: {offer.expiresAt}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )

  // ===== الإضافات =====
  const renderAddons = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">الإضافات (Add-ons)</h3>
        <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2">
          <FaPlus /> إضافة جديدة
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {meals.flatMap(meal => 
          (meal.addons || []).map(addon => ({
            ...addon,
            mealName: meal.name,
          }))
        ).map((addon, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="bg-primary-cream/30 rounded-2xl p-4 border border-primary-gold/10"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-primary-dark">{addon.name}</p>
                <p className="text-sm text-primary-terracotta font-bold">{addon.price} ج</p>
                <p className="text-xs text-primary-dark/40">{addon.calories} سعرة</p>
                <p className="text-xs text-primary-dark/30">من: {addon.mealName}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-bold text-white ${addon.isActive !== false ? 'bg-green-500' : 'bg-red-500'}`}>
                {addon.isActive !== false ? 'نشط' : 'غير نشط'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )

  // ===== تخصيص الوجبات =====
  const renderCustomizations = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">تخصيص الوجبات</h3>
        <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2">
          <FaPlus /> إضافة تخصيص
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {meals.map((meal) => (
          <div key={meal.id} className="bg-primary-cream/30 rounded-2xl p-4 border border-primary-gold/10">
            <h4 className="font-bold text-primary-dark flex items-center gap-2">
              <FaUtensils className="text-primary-gold" />
              {meal.name}
            </h4>
            
            <div className="space-y-3 mt-3">
              <div>
                <p className="text-sm font-medium text-primary-dark mb-1">مستوى الشطة</p>
                <div className="flex flex-wrap gap-1">
                  {meal.customizations?.spiceLevels?.map((level) => (
                    <span key={level} className="text-xs bg-white px-2 py-1 rounded-full text-primary-dark/70">
                      {level}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-primary-dark mb-1">مستوى الملح</p>
                <div className="flex flex-wrap gap-1">
                  {meal.customizations?.saltLevels?.map((level) => (
                    <span key={level} className="text-xs bg-white px-2 py-1 rounded-full text-primary-dark/70">
                      {level}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-primary-dark mb-1">الصوص</p>
                <div className="flex flex-wrap gap-1">
                  {meal.customizations?.sauceOptions?.map((sauce) => (
                    <span key={sauce} className="text-xs bg-white px-2 py-1 rounded-full text-primary-dark/70">
                      {sauce}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-primary-dark mb-1">الخبز</p>
                <div className="flex flex-wrap gap-1">
                  {meal.customizations?.breadOptions?.map((bread) => (
                    <span key={bread} className="text-xs bg-white px-2 py-1 rounded-full text-primary-dark/70">
                      {bread}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-primary-cream/50 rounded-lg p-2 mt-2">
                <p className="text-xs text-primary-dark/60">📝 {meal.preparationNotes}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // ===== الطهاة =====
  const renderChefs = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">الطهاة</h3>
        <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2">
          <FaUserPlus /> إضافة شيف
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {kitchenData.chefs.map((chef, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="bg-primary-cream/30 rounded-2xl p-4 border border-primary-gold/10"
          >
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-primary-gold/20">
                <img src={chef.image} alt={chef.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-primary-dark">{chef.name}</h4>
                <p className="text-sm text-primary-dark/60">{chef.specialty}</p>
                <p className="text-xs text-primary-dark/40">خبرة {chef.experience}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button className="flex-1 bg-primary-green hover:bg-primary-terracotta text-white text-sm font-bold py-1 rounded-lg transition-all">تعديل</button>
              <button className="px-3 py-1 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-all text-sm">حذف</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )

  // ===== الإعدادات =====
  const renderSettings = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
      <h3 className="text-xl font-bold text-primary-dark">إعدادات المطبخ</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="font-bold text-primary-dark">معلومات المطبخ</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
              <span className="text-primary-dark">اسم المطبخ</span>
              <span className="font-bold text-primary-dark">{kitchenData.name}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
              <span className="text-primary-dark">التصنيف</span>
              <span className="text-primary-dark">{kitchenData.category}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
              <span className="text-primary-dark">رقم الهاتف</span>
              <span className="text-primary-dark">{kitchenData.phone}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
              <span className="text-primary-dark">العنوان</span>
              <span className="text-primary-dark">{kitchenData.location}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-primary-dark">إعدادات التوصيل</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
              <span className="text-primary-dark">رسوم التوصيل</span>
              <span className="font-bold text-primary-dark">15 ج</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
              <span className="text-primary-dark">الحد الأدنى للطلب</span>
              <span className="font-bold text-primary-dark">50 ج</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
              <span className="text-primary-dark">وقت التوصيل المتوسط</span>
              <span className="font-bold text-primary-dark">30 دقيقة</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl">
              <span className="text-primary-dark">جاهز للتوصيل السريع</span>
              <span className={`font-bold ${meals.some(m => m.isReady) ? 'text-green-500' : 'text-red-500'}`}>
                {meals.some(m => m.isReady) ? 'نعم' : 'لا'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-6 py-2 rounded-xl transition-all duration-300">
        حفظ الإعدادات
      </button>
    </div>
  )

  return (
    <div className="min-h-screen bg-primary-cream">
      <header className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-50 md:hidden">
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-xl hover:bg-primary-cream transition-colors">
          <FaBars className="text-primary-dark" size={22} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-gold rounded-full flex items-center justify-center text-primary-dark font-bold text-sm">
            {user?.displayName?.[0] || 'ش'}
          </div>
          <h1 className="text-lg font-bold text-primary-dark">{tabs.find(t => t.id === activeTab)?.label || 'نظرة عامة'}</h1>
        </div>
        <button className="relative p-2 rounded-xl hover:bg-primary-cream transition-colors">
          <FaBell className="text-primary-dark/60" size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        </button>
      </header>

      <div className="flex flex-col md:flex-row">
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
                    <p className="text-xs text-white/50">لوحة الشيف</p>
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
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-gold flex items-center justify-center text-primary-dark font-bold">
                  {user?.displayName?.[0] || 'ش'}
                </div>
                <div>
                  <p className="text-sm font-bold text-primary-dark">{user?.displayName || 'شيف'}</p>
                  <p className="text-xs text-primary-dark/40">مدير المطبخ</p>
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

export default DashboardChef