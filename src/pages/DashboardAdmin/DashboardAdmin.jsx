/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/immutability */
/* eslint-disable no-unused-vars */
// src/pages/DashboardAdmin/DashboardAdmin.jsx
import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FaUsers, FaUtensils, FaShoppingBag, FaMoneyBillWave,
  FaStar, FaTags, FaPercent, FaBell, FaChartLine,
  FaBox, FaClock, FaCheckCircle, FaTimesCircle,
  FaPlus, FaEdit, FaTrash, FaEye, FaSearch,
  FaFilter, FaDownload, FaPrint, FaCalendarAlt,
  FaUserPlus, FaUserMinus, FaStore, FaList,
  FaGift, FaTruck, FaPhone, FaEnvelope,
  FaSpinner, FaChevronDown, FaChevronUp,
  FaBars, FaThLarge, FaFileAlt, 
  FaCog, FaSignOutAlt, FaHome, FaExclamationTriangle,
  FaEyeSlash, FaArrowLeft, FaArrowRight,
  FaTimes, FaCrown, FaInfoCircle
} from 'react-icons/fa'
import { FiSettings } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'
import FadeIn from '../../components/animations/FadeIn'
import {
  getKitchens,
  getMeals,
  getOrders,
  getUsers,
  getReviews,
  getOffers,
  addKitchen,
  updateKitchen,
  deleteKitchen,
  addMeal,
  updateMeal,
  deleteMeal,
  updateOrderStatus,
  addOffer,
} from '../../api/firestore'
import { uploadImageToCloudinary } from '../../api/cloudinary'
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../../api/firebase'

const DashboardAdmin = () => {
  const { user } = useAuth()
  
  // ===== حالة التبويبات =====
  const [activeTab, setActiveTab] = useState('overview')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  
  // ===== بيانات من Firebase =====
  const [kitchens, setKitchens] = useState([])
  const [meals, setMeals] = useState([])
  const [orders, setOrders] = useState([])
  const [users, setUsers] = useState([])
  const [reviews, setReviews] = useState([])
  const [offers, setOffers] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalKitchens: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    activeKitchens: 0,
    totalReviews: 0,
    conversionRate: 0
  })

  // ===== جلب البيانات =====
  const fetchData = useCallback(async () => {
    setLoading(true)
    
    try {
      const [kitchensRes, mealsRes, ordersRes, usersRes, reviewsRes, offersRes] = await Promise.all([
        getKitchens(),
        getMeals(),
        getOrders(),
        getUsers(),
        getReviews(),
        getOffers()
      ])

      if (kitchensRes.success) setKitchens(kitchensRes.data)
      if (mealsRes.success) setMeals(mealsRes.data)
      if (ordersRes.success) setOrders(ordersRes.data)
      if (usersRes.success) setUsers(usersRes.data)
      if (reviewsRes.success) setReviews(reviewsRes.data)
      if (offersRes.success) setOffers(offersRes.data)

      // تحديث الإحصائيات
      setStats({
        totalUsers: usersRes.success ? usersRes.data.length : 0,
        totalKitchens: kitchensRes.success ? kitchensRes.data.length : 0,
        totalOrders: ordersRes.success ? ordersRes.data.length : 0,
        totalRevenue: ordersRes.success ? ordersRes.data.reduce((sum, o) => sum + (o.total || 0), 0) : 0,
        pendingOrders: ordersRes.success ? ordersRes.data.filter(o => o.status === 'pending').length : 0,
        activeKitchens: kitchensRes.success ? kitchensRes.data.filter(k => k.isOpen).length : 0,
        totalReviews: reviewsRes.success ? reviewsRes.data.length : 0,
        conversionRate: 3.2
      })
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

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

  // ===== تغيير دور المستخدم =====
  const handleRoleChange = useCallback(async (userId, newRole) => {
    if (!window.confirm(`هل أنت متأكد من تغيير دور المستخدم إلى "${newRole}"؟`)) {
      return
    }

    try {
      const userRef = doc(db, 'users', userId)
      await updateDoc(userRef, {
        role: newRole,
        updatedAt: serverTimestamp(),
      })

      setUsers(prevUsers => 
        prevUsers.map(u => 
          u.id === userId ? { ...u, role: newRole } : u
        )
      )

      alert(`✅ تم تغيير دور المستخدم بنجاح إلى "${newRole}"`)
    } catch (error) {
      console.error('Error changing role:', error)
      alert('❌ حدث خطأ أثناء تغيير الدور')
    }
  }, [])

  // ===== تعيين شيف لمطبخ =====
  const assignChefToKitchen = useCallback(async (kitchenId) => {
    const availableChefs = users.filter(u => u.role === 'chef' && !u.kitchenId)
    
    if (availableChefs.length === 0) {
      alert('لا يوجد شيف متاح حالياً. قم بترقية مستخدم إلى شيف أولاً.')
      return
    }

    const chefList = availableChefs.map((c, i) => `${i+1}. ${c.name || 'مستخدم'} (${c.email})`).join('\n')
    const choice = prompt(`اختر رقم الشيف:\n${chefList}`)
    
    if (choice) {
      const index = parseInt(choice) - 1
      if (index >= 0 && index < availableChefs.length) {
        const selectedChef = availableChefs[index]
        
        try {
          await updateDoc(doc(db, 'kitchens', kitchenId), {
            chefId: selectedChef.id,
            chefName: selectedChef.name || 'شيف',
            updatedAt: serverTimestamp()
          })
          
          await updateDoc(doc(db, 'users', selectedChef.id), {
            kitchenId: kitchenId,
            updatedAt: serverTimestamp()
          })
          
          alert(`✅ تم تعيين "${selectedChef.name || 'الشيف'}" كشيف للمطبخ بنجاح`)
          fetchData()
        } catch (error) {
          console.error('Error assigning chef:', error)
          alert('❌ حدث خطأ أثناء تعيين الشيف')
        }
      }
    }
  }, [users, fetchData])

  // ===== تحليلات إضافية =====
  const analytics = {
    pageViews: 45230,
    uniqueVisitors: 8760,
    avgSessionTime: '4:32',
    bounceRate: '23%',
    topKitchens: [
      { name: 'مطبخ أم أحمد', views: 2340, orders: 180 },
      { name: 'مطبخ ست الحبايب', views: 1890, orders: 150 },
      { name: 'مطبخ أبو علي', views: 1560, orders: 120 },
    ],
    topMeals: [
      { name: 'شاورما', addedToCart: 340, orders: 280 },
      { name: 'كفتة مشوية', addedToCart: 290, orders: 240 },
      { name: 'كنافة', addedToCart: 230, orders: 190 },
      { name: 'سمك فيليه', addedToCart: 180, orders: 140 },
    ],
    dailyStats: [
      { day: 'السبت', orders: 45, revenue: 11250 },
      { day: 'الأحد', orders: 52, revenue: 13000 },
      { day: 'الاثنين', orders: 38, revenue: 9500 },
      { day: 'الثلاثاء', orders: 48, revenue: 12000 },
      { day: 'الأربعاء', orders: 55, revenue: 13750 },
      { day: 'الخميس', orders: 62, revenue: 15500 },
      { day: 'الجمعة', orders: 56, revenue: 14000 },
    ]
  }

  // ===== حالة الحالات =====
  const getStatusBadge = useCallback((status) => {
    const statusMap = {
      pending: { label: 'قيد الانتظار', color: 'bg-yellow-500' },
      preparing: { label: 'جاري التحضير', color: 'bg-blue-500' },
      delivering: { label: 'في الطريق', color: 'bg-purple-500' },
      completed: { label: 'تم التوصيل', color: 'bg-green-500' },
      cancelled: { label: 'ملغي', color: 'bg-red-500' },
      active: { label: 'نشط', color: 'bg-green-500' },
      inactive: { label: 'غير نشط', color: 'bg-red-500' },
    }
    return statusMap[status] || { label: status || 'غير معروف', color: 'bg-gray-500' }
  }, [])

  // ===== إحصائيات الحالة =====
  const orderStats = {
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    delivering: orders.filter(o => o.status === 'delivering').length,
    completed: orders.filter(o => o.status === 'completed').length,
  }

  // ===== التبويبات =====
  const tabs = [
    { id: 'overview', icon: FaChartLine, label: 'نظرة عامة' },
    { id: 'analytics', icon: FaChartLine, label: 'تحليلات' },
    { id: 'orders', icon: FaShoppingBag, label: 'الطلبات' },
    { id: 'kitchens', icon: FaStore, label: 'المطابخ' },
    { id: 'meals', icon: FaUtensils, label: 'الوجبات' },
    { id: 'users', icon: FaUsers, label: 'المستخدمين' },
    { id: 'roles', icon: FaCrown, label: 'إدارة الأدوار' },
    { id: 'reviews', icon: FaStar, label: 'التقييمات' },
    { id: 'offers', icon: FaTags, label: 'العروض' },
    { id: 'banners', icon: FaFileAlt, label: 'البنرات' },
    { id: 'settings', icon: FiSettings, label: 'الإعدادات' },
  ]

  // ===== عرض المحتوى حسب التبويب =====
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
      case 'analytics': return renderAnalytics()
      case 'orders': return renderOrders()
      case 'kitchens': return renderKitchens()
      case 'meals': return renderMeals()
      case 'users': return renderUsers()
      case 'roles': return renderRoles()
      case 'reviews': return renderReviews()
      case 'offers': return renderOffers()
      case 'banners': return renderBanners()
      case 'settings': return renderSettings()
      default: return renderOverview()
    }
  }, [activeTab, loading])

  // ===== تبويب النظرة العامة =====
  const renderOverview = useCallback(() => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: FaUsers, label: 'المستخدمين', value: stats.totalUsers, color: 'from-blue-500 to-blue-600' },
          { icon: FaStore, label: 'المطابخ', value: stats.totalKitchens, color: 'from-green-500 to-green-600' },
          { icon: FaShoppingBag, label: 'الطلبات', value: stats.totalOrders, color: 'from-purple-500 to-purple-600' },
          { icon: FaMoneyBillWave, label: 'الإيرادات', value: `${stats.totalRevenue} ج`, color: 'from-yellow-500 to-yellow-600' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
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
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-bold text-primary-dark mb-4">حالة الطلبات</h3>
          <div className="space-y-3">
            {[
              { label: 'قيد الانتظار', count: orderStats.pending, color: 'bg-yellow-500' },
              { label: 'جاري التحضير', count: orderStats.preparing, color: 'bg-blue-500' },
              { label: 'في الطريق', count: orderStats.delivering, color: 'bg-purple-500' },
              { label: 'تم التوصيل', count: orderStats.completed, color: 'bg-green-500' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${item.color} animate-pulse`} />
                <span className="flex-1 text-sm text-primary-dark/70">{item.label}</span>
                <span className="font-bold text-primary-dark">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-bold text-primary-dark mb-4">أحدث النشاطات</h3>
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex items-center gap-3 p-2 hover:bg-primary-cream rounded-xl transition-all">
                <div className={`w-8 h-8 rounded-full ${getStatusBadge(order.status).color} flex items-center justify-center text-white text-xs`}>
                  <FaBox size={12} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-primary-dark">{order.customer || 'عميل'}</p>
                  <p className="text-xs text-primary-dark/40">{order.id}</p>
                </div>
                <span className="text-xs text-primary-dark/40">{order.date || ''}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ), [stats, orderStats, orders, getStatusBadge])

  // ===== تبويب التحليلات =====
  const renderAnalytics = useCallback(() => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: FaEye, label: 'مشاهدات الصفحات', value: analytics.pageViews, color: 'from-indigo-500 to-indigo-600' },
          { icon: FaUsers, label: 'زوار فريدين', value: analytics.uniqueVisitors, color: 'from-pink-500 to-pink-600' },
          { icon: FaClock, label: 'متوسط الوقت', value: analytics.avgSessionTime, color: 'from-teal-500 to-teal-600' },
          { icon: FaChartLine, label: 'معدل الارتداد', value: analytics.bounceRate, color: 'from-orange-500 to-orange-600' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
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
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-bold text-primary-dark mb-4 flex items-center gap-2">
            <FaStore className="text-primary-gold" />
            أفضل المطابخ من حيث المشاهدات
          </h3>
          <div className="space-y-4">
            {analytics.topKitchens.map((kitchen, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary-gold/20 flex items-center justify-center text-primary-gold font-bold text-sm">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-primary-dark">{kitchen.name}</p>
                  <p className="text-xs text-primary-dark/40">{kitchen.views} مشاهدة</p>
                </div>
                <span className="text-sm font-bold text-primary-terracotta">{kitchen.orders} طلب</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-bold text-primary-dark mb-4 flex items-center gap-2">
            <FaUtensils className="text-primary-gold" />
            أفضل الأكلات في السلة
          </h3>
          <div className="space-y-4">
            {analytics.topMeals.map((meal, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary-gold/20 flex items-center justify-center text-primary-gold font-bold text-sm">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-primary-dark">{meal.name}</p>
                  <p className="text-xs text-primary-dark/40">أضيف للسلة {meal.addedToCart} مرة</p>
                </div>
                <span className="text-sm font-bold text-primary-terracotta">{meal.orders} طلب</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
        <h3 className="text-lg font-bold text-primary-dark mb-4 flex items-center gap-2">
          <FaCalendarAlt className="text-primary-gold" />
          الإحصائيات اليومية
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-primary-cream/50">
              <tr>
                {['اليوم', 'الطلبات', 'الإيرادات'].map((header) => (
                  <th key={header} className="px-4 py-3 text-right text-sm font-bold text-primary-dark/60">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {analytics.dailyStats.map((day) => (
                <tr key={day.day} className="border-b border-primary-gold/5 hover:bg-primary-cream/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-primary-dark">{day.day}</td>
                  <td className="px-4 py-3 text-sm text-primary-dark/70">{day.orders}</td>
                  <td className="px-4 py-3 text-sm font-bold text-primary-terracotta">{day.revenue} ج</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  ), [])

  // ===== تبويب الطلبات =====
  const renderOrders = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="p-6 border-b border-primary-gold/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">جميع الطلبات</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{orders.length} طلب</span>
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
          <button className="p-2 rounded-xl bg-primary-gold/10 hover:bg-primary-gold/20 transition-colors">
            <FaDownload className="text-primary-gold" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-primary-cream/50">
            <tr>
              {['رقم الطلب', 'العميل', 'المطبخ', 'المنتجات', 'الإجمالي', 'الحالة', 'التاريخ', ''].map((header) => (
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
                <td className="px-6 py-4 text-sm text-primary-dark">{order.customer || 'عميل'}</td>
                <td className="px-6 py-4 text-sm text-primary-dark/70">{order.kitchen || 'مطبخ'}</td>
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ), [orders, searchQuery, getStatusBadge])

  // ===== تبويب المطابخ =====
  const renderKitchens = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="p-6 border-b border-primary-gold/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">المطابخ</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{kitchens.length} مطبخ</span>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105"
        >
          <FaPlus />
          إضافة مطبخ
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
        {kitchens.map((kitchen) => (
          <motion.div
            key={kitchen.id}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-primary-cream/30 rounded-2xl p-4 border border-primary-gold/10 hover:border-primary-gold transition-all hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-primary-dark">{kitchen.name}</h4>
                <p className="text-sm text-primary-dark/60">{kitchen.category}</p>
                {kitchen.chefName && (
                  <p className="text-xs text-primary-gold">👨‍🍳 {kitchen.chefName}</p>
                )}
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-bold text-white ${kitchen.isOpen ? 'bg-green-500' : 'bg-red-500'}`}>
                {kitchen.isOpen ? 'نشط' : 'غير نشط'}
              </div>
            </div>
            <div className="flex items-center gap-4 mt-3 text-sm">
              <span className="text-primary-dark/60">⭐ {kitchen.rating || 0}</span>
              <span className="text-primary-dark/60">📦 {kitchen.ordersCount || 0} طلب</span>
              <span className="text-primary-dark/60">🍽️ {kitchen.mealsCount || 0} وجبة</span>
            </div>
            {kitchen.offer && (
              <div className="mt-2 bg-primary-gold/10 rounded-lg px-3 py-1 text-xs text-primary-gold font-bold animate-pulse">
                {kitchen.offer}
              </div>
            )}
            <div className="flex gap-2 mt-3">
              <button 
                onClick={() => assignChefToKitchen(kitchen.id)}
                className="flex-1 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark text-sm font-bold py-1 rounded-lg transition-all hover:scale-105"
              >
                <FaUserPlus className="inline mr-1" />
                تعيين شيف
              </button>
              <button className="flex-1 bg-primary-green hover:bg-primary-terracotta text-white text-sm font-bold py-1 rounded-lg transition-all hover:scale-105">
                تعديل
              </button>
              <button 
                onClick={() => deleteKitchen(kitchen.id)}
                className="px-3 py-1 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-all text-sm hover:scale-105"
              >
                حذف
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  ), [kitchens, assignChefToKitchen])

  // ===== تبويب الوجبات =====
  const renderMeals = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">الوجبات</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{meals.length} وجبة</span>
        </div>
        <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105">
          <FaPlus />
          إضافة وجبة
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {meals.map((meal, index) => (
          <motion.div
            key={meal.id || index}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-primary-cream/30 rounded-2xl p-4 border border-primary-gold/10 hover:border-primary-gold transition-all hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-primary-dark">{meal.name}</h4>
                <p className="text-sm text-primary-dark/60">{meal.kitchenName || 'مطبخ'}</p>
                <p className="text-xs text-primary-dark/40">{meal.category}</p>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-bold text-white ${meal.isActive ? 'bg-green-500' : 'bg-red-500'}`}>
                {meal.isActive ? 'متاحة' : 'غير متاحة'}
              </div>
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="font-bold text-primary-terracotta">{meal.price || 0} ج</span>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg hover:bg-primary-cream transition-colors hover:scale-110">
                  <FaEdit className="text-primary-dark/40" />
                </button>
                <button className="p-2 rounded-lg hover:bg-red-50 transition-colors hover:scale-110">
                  <FaTrash className="text-red-400" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  ), [meals])

  // ===== تبويب المستخدمين =====
  const renderUsers = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="p-6 border-b border-primary-gold/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">المستخدمين</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{users.length} مستخدم</span>
        </div>
        <div className="flex gap-3">
          <button className="p-2 rounded-xl border border-primary-gold/20 hover:bg-primary-cream transition-colors hover:scale-105">
            <FaDownload className="text-primary-dark/60" />
          </button>
          <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105">
            <FaUserPlus />
            إضافة مستخدم
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-primary-cream/50">
            <tr>
              {['الاسم', 'البريد الإلكتروني', 'الدور', 'تغيير الدور', 'الطلبات', 'تاريخ الانضمام', 'الحالة', ''].map((header) => (
                <th key={header} className="px-6 py-3 text-right text-sm font-bold text-primary-dark/60">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-primary-gold/5 hover:bg-primary-cream/30 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-primary-dark">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary-gold/20 flex items-center justify-center text-primary-gold font-bold text-sm">
                      {user.name?.[0] || '?'}
                    </div>
                    {user.name || 'مستخدم'}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-primary-dark/70">{user.email}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    user.role === 'admin' ? 'bg-yellow-100 text-yellow-700' :
                    user.role === 'chef' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {user.role === 'admin' ? '👑 أدمن' :
                     user.role === 'chef' ? '👨‍🍳 شيف' :
                     '👤 مستخدم'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <select
                    value={user.role || 'user'}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="px-2 py-1 rounded-lg border border-primary-gold/20 text-sm bg-white focus:border-primary-gold outline-none"
                  >
                    <option value="user">👤 مستخدم</option>
                    <option value="chef">👨‍🍳 شيف</option>
                    <option value="admin">👑 أدمن</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-sm text-primary-dark/70">{user.ordersCount || 0}</td>
                <td className="px-6 py-4 text-sm text-primary-dark/40">
                  {user.createdAt?.toDate?.().toLocaleDateString() || '2024-01-01'}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold text-white ${user.isActive !== false ? 'bg-green-500' : 'bg-red-500'}`}>
                    {user.isActive !== false ? 'نشط' : 'غير نشط'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg hover:bg-primary-cream transition-colors hover:scale-110">
                      <FaEdit className="text-primary-dark/40" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-red-50 transition-colors hover:scale-110">
                      <FaTrash className="text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ), [users, handleRoleChange])

  // ===== تبويب إدارة الأدوار =====
  const renderRoles = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6 hover:shadow-xl transition-shadow">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-xl font-bold text-primary-dark">إدارة الأدوار والصلاحيات</h3>
        <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105">
          <FaUserPlus />
          إضافة دور جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { role: '👑 أدمن', count: users.filter(u => u.role === 'admin').length, color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
          { role: '👨‍🍳 شيف', count: users.filter(u => u.role === 'chef').length, color: 'bg-blue-100 text-blue-700 border-blue-200' },
          { role: '👤 مستخدم', count: users.filter(u => u.role === 'user' || !u.role).length, color: 'bg-green-100 text-green-700 border-green-200' },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02, y: -5 }}
            className={`rounded-2xl p-4 border-2 ${item.color} text-center`}
          >
            <p className="text-2xl font-bold">{item.count}</p>
            <p className="text-sm">{item.role}</p>
          </motion.div>
        ))}
      </div>

      <div className="overflow-x-auto mt-6">
        <table className="w-full">
          <thead className="bg-primary-cream/50">
            <tr>
              {['المستخدم', 'البريد الإلكتروني', 'الدور الحالي', 'تغيير الدور', 'المطبخ (للشيف)', 'تاريخ التعديل', ''].map((header) => (
                <th key={header} className="px-4 py-3 text-right text-sm font-bold text-primary-dark/60">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-primary-gold/5 hover:bg-primary-cream/30 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-primary-dark">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary-gold/20 flex items-center justify-center text-primary-gold font-bold text-sm">
                      {user.name?.[0] || '?'}
                    </div>
                    {user.name || 'مستخدم'}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-primary-dark/70">{user.email}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    user.role === 'admin' ? 'bg-yellow-100 text-yellow-700' :
                    user.role === 'chef' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {user.role === 'admin' ? '👑 أدمن' :
                     user.role === 'chef' ? '👨‍🍳 شيف' :
                     '👤 مستخدم'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <select
                    value={user.role || 'user'}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="px-3 py-1 rounded-lg border border-primary-gold/20 text-sm bg-white focus:border-primary-gold outline-none"
                  >
                    <option value="user">👤 مستخدم</option>
                    <option value="chef">👨‍🍳 شيف</option>
                    <option value="admin">👑 أدمن</option>
                  </select>
                </td>
                <td className="px-4 py-3 text-sm text-primary-dark/70">
                  {user.kitchenId ? 
                    <span className="text-primary-gold font-bold">
                      {kitchens.find(k => k.id === user.kitchenId)?.name || 'مطبخ'}
                    </span> : 
                    <span className="text-primary-dark/40">غير معين</span>
                  }
                </td>
                <td className="px-4 py-3 text-sm text-primary-dark/40">
                  {user.updatedAt?.toDate?.().toLocaleDateString() || 'اليوم'}
                </td>
                <td className="px-4 py-3">
                  <button 
                    onClick={() => {
                      if (user.role === 'chef' && user.kitchenId) {
                        const kitchen = kitchens.find(k => k.id === user.kitchenId)
                        alert(`👨‍🍳 الشيف: ${user.name}\n🏪 المطبخ: ${kitchen?.name || 'غير معروف'}\n📧 ${user.email}`)
                      } else {
                        alert(`👤 المستخدم: ${user.name}\n📧 البريد: ${user.email}\n🎯 الدور: ${user.role || 'مستخدم'}`)
                      }
                    }}
                    className="p-2 rounded-lg hover:bg-primary-cream transition-colors hover:scale-110"
                  >
                    <FaInfoCircle className="text-primary-dark/40" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ), [users, kitchens, handleRoleChange])

  // ===== تبويب التقييمات =====
  const renderReviews = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">التقييمات</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{reviews.length} تقييم</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span className="font-bold text-primary-dark">4.8</span>
            <span className="text-primary-dark/40">/ 5</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-primary-cream/30 rounded-2xl p-4 border border-primary-gold/10 hover:border-primary-gold transition-all hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-gold/20 flex items-center justify-center text-primary-gold font-bold">
                  {review.userName?.[0] || '?'}
                </div>
                <div>
                  <p className="font-bold text-primary-dark">{review.userName || 'مستخدم'}</p>
                  <p className="text-sm text-primary-dark/60">{review.kitchenName || 'مطبخ'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < (review.rating || 0) ? 'text-yellow-400' : 'text-gray-300'} size={14} />
                  ))}
                </div>
                <span className="text-xs text-primary-dark/40">{review.createdAt?.toDate?.().toLocaleDateString() || '2024-08-04'}</span>
              </div>
            </div>
            <p className="text-primary-dark/70 mt-2">{review.comment}</p>
            <div className="flex gap-2 mt-3">
              <button className="text-sm text-green-500 hover:text-green-600 transition-colors hover:scale-105">موافقة</button>
              <button className="text-sm text-red-500 hover:text-red-600 transition-colors hover:scale-105">رفض</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  ), [reviews])

  // ===== تبويب العروض =====
  const renderOffers = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-primary-dark">العروض والكوبونات</h3>
          <span className="bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full text-sm">{offers.length} عرض</span>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105"
        >
          <FaPlus />
          إضافة عرض
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offers.map((offer) => (
          <motion.div
            key={offer.id}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-gradient-to-br from-primary-gold/10 to-primary-terracotta/10 rounded-2xl p-4 border border-primary-gold/20 hover:border-primary-gold transition-all hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-primary-dark">كود: {offer.code}</p>
                <p className="text-sm text-primary-dark/60">
                  {offer.type === 'percentage' ? `${offer.discount}% خصم` : 'توصيل مجاني'}
                </p>
              </div>
              <div className="bg-primary-gold/20 px-3 py-1 rounded-full text-xs font-bold text-primary-dark">
                {offer.usedCount || 0}/{offer.maxUsage || 100}
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 text-sm">
              <span className="text-primary-dark/40">ينتهي: {offer.expiresAt || '2024-12-31'}</span>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg hover:bg-primary-cream transition-colors hover:scale-110">
                  <FaEdit className="text-primary-dark/40" />
                </button>
                <button className="p-2 rounded-lg hover:bg-red-50 transition-colors hover:scale-110">
                  <FaTrash className="text-red-400" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  ), [offers])

  // ===== تبويب البنرات =====
  const renderBanners = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-primary-dark">البنرات الإعلانية</h3>
        <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105">
          <FaPlus />
          إضافة بانر
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: 'خصم 20% على أول طلب', image: '/images/ad1.jpg', active: true, clicks: 450 },
          { title: 'توصيل مجاني لأول 100 عميل', image: '/images/ad2.jpg', active: true, clicks: 320 },
          { title: 'هدية مجانية مع كل طلب', image: '/images/ad3.jpg', active: false, clicks: 120 },
        ].map((banner, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02, y: -5 }}
            className="relative rounded-2xl overflow-hidden h-40 group cursor-pointer hover:shadow-xl transition-all"
          >
            <img src={banner.image} alt={banner.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="font-bold text-lg">{banner.title}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="opacity-80">👁️ {banner.clicks} مشاهدة</span>
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${banner.active ? 'bg-green-500' : 'bg-red-500'}`}>
                  {banner.active ? 'نشط' : 'غير نشط'}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  ), [])

  // ===== تبويب الإعدادات =====
  const renderSettings = useCallback(() => (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6 hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-bold text-primary-dark">إعدادات الموقع</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="font-bold text-primary-dark">إعدادات عامة</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl hover:bg-primary-cream/50 transition-colors">
              <span className="text-primary-dark">اسم الموقع</span>
              <span className="font-bold text-primary-dark">ماي سفرة</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl hover:bg-primary-cream/50 transition-colors">
              <span className="text-primary-dark">البريد الإلكتروني</span>
              <span className="text-primary-dark">info@my-sofra.com</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl hover:bg-primary-cream/50 transition-colors">
              <span className="text-primary-dark">رقم الهاتف</span>
              <span className="text-primary-dark">01012345678</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-primary-dark">إعدادات التوصيل</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl hover:bg-primary-cream/50 transition-colors">
              <span className="text-primary-dark">رسوم التوصيل</span>
              <span className="font-bold text-primary-dark">15 ج</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl hover:bg-primary-cream/50 transition-colors">
              <span className="text-primary-dark">الحد الأدنى للطلب</span>
              <span className="font-bold text-primary-dark">50 ج</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary-cream/30 rounded-xl hover:bg-primary-cream/50 transition-colors">
              <span className="text-primary-dark">وقت التوصيل المتوسط</span>
              <span className="font-bold text-primary-dark">30 دقيقة</span>
            </div>
          </div>
        </div>
      </div>

      <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-6 py-2 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg">
        حفظ الإعدادات
      </button>
    </div>
  ), [])

  return (
    <div className="min-h-screen bg-primary-cream">
      <header className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-50 md:hidden">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-xl hover:bg-primary-cream transition-colors hover:scale-110"
        >
          <FaBars className="text-primary-dark" size={22} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-gold rounded-full flex items-center justify-center text-primary-dark font-bold text-sm">
            {user?.displayName?.[0] || 'أ'}
          </div>
          <h1 className="text-lg font-bold text-primary-dark">
            {tabs.find(t => t.id === activeTab)?.label || 'نظرة عامة'}
          </h1>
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
                  <div className="w-10 h-10 bg-primary-gold rounded-xl flex items-center justify-center text-primary-dark font-bold text-xl hover:scale-110 transition-transform">
                    م
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">ماي سفرة</h2>
                    <p className="text-xs text-white/50">لوحة التحكم</p>
                  </div>
                </Link>
              </div>

              <div className="md:hidden p-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-gold rounded-xl flex items-center justify-center text-primary-dark font-bold text-sm">
                    م
                  </div>
                  <h2 className="text-lg font-bold">ماي سفرة</h2>
                </div>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="text-white/50 hover:text-white transition-colors p-2"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id)
                      if (window.innerWidth < 768) setIsSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-primary-gold text-primary-dark font-bold shadow-lg shadow-primary-gold/20'
                        : 'hover:bg-white/10 text-white/70 hover:text-white'
                    }`}
                  >
                    <tab.icon size={18} />
                    <span className="text-sm">{tab.label}</span>
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="mr-auto w-1 h-6 bg-primary-gold rounded-full"
                      />
                    )}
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
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-xl hover:bg-primary-cream transition-colors hover:scale-110"
              >
                <FaBars className="text-primary-dark" size={20} />
              </button>
              <h1 className="text-xl font-bold text-primary-dark">
                {tabs.find(t => t.id === activeTab)?.label || 'نظرة عامة'}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-xl hover:bg-primary-cream transition-colors hover:scale-110">
                <FaBell className="text-primary-dark/60" size={20} />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-gold flex items-center justify-center text-primary-dark font-bold hover:scale-110 transition-transform cursor-pointer">
                  {user?.displayName?.[0] || 'أ'}
                </div>
                <div>
                  <p className="text-sm font-bold text-primary-dark">{user?.displayName || 'أدمن'}</p>
                  <p className="text-xs text-primary-dark/40">مدير النظام</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-y-auto">
            <FadeIn>
              {renderContent()}
            </FadeIn>
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardAdmin