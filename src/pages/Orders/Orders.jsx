/* eslint-disable no-unused-vars */
// src/pages/Orders/Orders.jsx
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaArrowLeft, FaSearch, FaFilter, FaStar, 
  FaClock, FaCheckCircle, FaTimesCircle, FaTruck,
  FaBox, FaEye, FaPrint, FaDownload, FaCalendarAlt,
  FaChevronDown, FaChevronUp, FaSpinner
} from 'react-icons/fa'
import { useAuth } from '../../hooks/useAuth'
import FadeIn from '../../components/animations/FadeIn'

const Orders = () => {
  const { user } = useAuth()
  
  // ===== حالة البحث والفلترة =====
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('الكل')
  const [expandedOrder, setExpandedOrder] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // ===== بيانات الطلبات =====
  const [orders, setOrders] = useState([
    {
      id: '#SOFRA-001',
      date: '2024-08-04',
      time: '14:30',
      kitchen: 'مطبخ أم أحمد',
      items: [
        { name: 'شاورما', quantity: 2, price: 60 },
        { name: 'كفتة مشوية', quantity: 1, price: 80 },
      ],
      total: 200,
      status: 'delivered',
      payment: 'cash',
      deliveryFee: 15,
      address: 'شبرا - شارع مصر - بجوار المدرسة',
      estimatedTime: '30-45 دقيقة',
      rating: null
    },
    {
      id: '#SOFRA-002',
      date: '2024-08-02',
      time: '12:15',
      kitchen: 'مطبخ ست الحبايب',
      items: [
        { name: 'كنافة', quantity: 2, price: 40 },
        { name: 'محشى ورق عنب', quantity: 1, price: 50 },
      ],
      total: 130,
      status: 'pending',
      payment: 'instapay',
      deliveryFee: 15,
      address: 'شبرا - ميدان - بجوار المسجد',
      estimatedTime: '45-60 دقيقة',
      rating: null
    },
    {
      id: '#SOFRA-003',
      date: '2024-07-30',
      time: '19:45',
      kitchen: 'مطبخ أبو علي',
      items: [
        { name: 'شيش طاووق', quantity: 3, price: 70 },
        { name: 'لحم بالعظم', quantity: 1, price: 150 },
      ],
      total: 360,
      status: 'preparing',
      payment: 'cash',
      deliveryFee: 15,
      address: 'شبرا - السكة - بجوار المستشفى',
      estimatedTime: '30-45 دقيقة',
      rating: null
    },
    {
      id: '#SOFRA-004',
      date: '2024-07-28',
      time: '13:00',
      kitchen: 'مطبخ الحلويات',
      items: [
        { name: 'كنافة', quantity: 1, price: 40 },
        { name: 'بسبوسة', quantity: 2, price: 35 },
      ],
      total: 110,
      status: 'delivered',
      payment: 'orange',
      deliveryFee: 0,
      address: 'شبرا - الحلويات - بجوار الحديقة',
      estimatedTime: '20-30 دقيقة',
      rating: 5
    },
    {
      id: '#SOFRA-005',
      date: '2024-07-25',
      time: '20:30',
      kitchen: 'مطبخ الشيف',
      items: [
        { name: 'شاورما', quantity: 4, price: 60 },
        { name: 'كفتة مشوية', quantity: 2, price: 80 },
        { name: 'كنافة', quantity: 1, price: 40 },
      ],
      total: 440,
      status: 'cancelled',
      payment: 'cash',
      deliveryFee: 15,
      address: 'شبرا - الشيف - بجوار النادي',
      estimatedTime: 'غير محدد',
      rating: null
    },
    {
      id: '#SOFRA-006',
      date: '2024-07-22',
      time: '18:00',
      kitchen: 'مطبخ أم أحمد',
      items: [
        { name: 'سمك فيليه', quantity: 2, price: 120 },
        { name: 'أرز', quantity: 1, price: 25 },
      ],
      total: 265,
      status: 'delivered',
      payment: 'instapay',
      deliveryFee: 15,
      address: 'شبرا - شارع مصر - بجوار المدرسة',
      estimatedTime: '35-50 دقيقة',
      rating: 4
    },
  ])

  // ===== إحصائيات =====
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    delivering: orders.filter(o => o.status === 'delivering').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  }

  // ===== حالة الحالات =====
  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { label: 'قيد الانتظار', color: 'bg-yellow-500', icon: FaClock },
      preparing: { label: 'جاري التحضير', color: 'bg-blue-500', icon: FaSpinner },
      delivering: { label: 'في الطريق', color: 'bg-purple-500', icon: FaTruck },
      delivered: { label: 'تم التوصيل', color: 'bg-green-500', icon: FaCheckCircle },
      cancelled: { label: 'ملغي', color: 'bg-red-500', icon: FaTimesCircle },
    }
    return statusMap[status] || { label: status, color: 'bg-gray-500', icon: FaBox }
  }

  // ===== فلترة الطلبات =====
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.includes(searchQuery) || 
                          order.kitchen.includes(searchQuery)
    const matchesStatus = filterStatus === 'الكل' || order.status === filterStatus
    return matchesSearch && matchesStatus
  })

  // ===== تقييم الطلب =====
  const rateOrder = (orderId, rating) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, rating } : order
    ))
  }

  // ===== إعادة الطلب =====
  const reorder = (order) => {
    // محاكاة إعادة الطلب
    alert(`تم إعادة طلب ${order.id} بنجاح!`)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-primary-cream py-8 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* ===== زر العودة ===== */}
        <Link to="/" className="inline-flex items-center gap-2 text-primary-dark hover:text-primary-green transition-colors font-medium mb-6">
          <FaArrowLeft />
          العودة للرئيسية
        </Link>

        {/* ===== العنوان والإحصائيات ===== */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-primary-dark">طلباتي</h1>
            <p className="text-primary-dark/60 mt-1">إدارة ومتابعة جميع طلباتك</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 text-sm">
              <FaDownload />
              تصدير
            </button>
          </div>
        </div>

        {/* ===== إحصائيات سريعة ===== */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
          {[
            { label: 'الكل', value: stats.total, color: 'bg-gray-500' },
            { label: 'قيد الانتظار', value: stats.pending, color: 'bg-yellow-500' },
            { label: 'جاري التحضير', value: stats.preparing, color: 'bg-blue-500' },
            { label: 'في الطريق', value: stats.delivering, color: 'bg-purple-500' },
            { label: 'تم التوصيل', value: stats.delivered, color: 'bg-green-500' },
            { label: 'ملغي', value: stats.cancelled, color: 'bg-red-500' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05 }}
              className={`${stat.color} rounded-xl p-3 text-white text-center shadow-lg`}
            >
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-xs opacity-80">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* ===== بحث وفلترة ===== */}
        <div className="flex flex-wrap items-center gap-4 mb-6 bg-white rounded-2xl shadow-lg p-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-primary-dark/30" />
            <input
              type="text"
              placeholder="ابحث برقم الطلب أو المطبخ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 pr-12 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <FaFilter className="text-primary-dark/40" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="p-3 border border-primary-gold/20 rounded-xl focus:border-primary-gold outline-none transition-all bg-white"
            >
              {['الكل', 'pending', 'preparing', 'delivering', 'delivered', 'cancelled'].map((status) => (
                <option key={status} value={status}>
                  {status === 'الكل' ? 'جميع الحالات' : getStatusBadge(status).label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ===== قائمة الطلبات ===== */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
              <FaBox className="text-6xl text-primary-dark/20 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-primary-dark mb-2">لا توجد طلبات</h3>
              <p className="text-primary-dark/60">لم تقم بإجراء أي طلبات بعد</p>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const StatusIcon = getStatusBadge(order.status).icon
              const isExpanded = expandedOrder === order.id

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-transparent hover:border-primary-gold/30 transition-all"
                >
                  {/* ===== رأس الطلب ===== */}
                  <div 
                    className="p-4 cursor-pointer hover:bg-primary-cream/30 transition-colors"
                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full ${getStatusBadge(order.status).color} flex items-center justify-center text-white`}>
                          <StatusIcon size={18} />
                        </div>
                        <div>
                          <p className="font-bold text-primary-dark">{order.id}</p>
                          <p className="text-sm text-primary-dark/60">{order.kitchen}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-left">
                          <p className="font-bold text-primary-terracotta">{order.total} ج</p>
                          <p className="text-xs text-primary-dark/40">{order.date}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getStatusBadge(order.status).color}`}>
                          {getStatusBadge(order.status).label}
                        </span>
                        <button className="p-2 rounded-full hover:bg-primary-cream transition-colors">
                          {isExpanded ? <FaChevronUp className="text-primary-dark/40" /> : <FaChevronDown className="text-primary-dark/40" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* ===== تفاصيل الطلب ===== */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-primary-gold/10"
                      >
                        <div className="p-4 space-y-4">
                          {/* المنتجات */}
                          <div>
                            <h4 className="font-bold text-primary-dark mb-2">المنتجات</h4>
                            <div className="space-y-2">
                              {order.items.map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-primary-cream/30 rounded-xl">
                                  <div>
                                    <p className="font-medium text-primary-dark">{item.name}</p>
                                    <p className="text-xs text-primary-dark/40">الكمية: {item.quantity}</p>
                                  </div>
                                  <p className="font-bold text-primary-terracotta">{item.price * item.quantity} ج</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* معلومات التوصيل */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-primary-cream/30 rounded-xl p-4">
                            <div>
                              <p className="text-sm text-primary-dark/60">طريقة الدفع</p>
                              <p className="font-medium text-primary-dark">
                                {order.payment === 'cash' ? 'دفع عند الاستلام' : 
                                 order.payment === 'instapay' ? 'إنستاباي' : 
                                 order.payment === 'orange' ? 'أورانج كاش' : order.payment}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-primary-dark/60">رسوم التوصيل</p>
                              <p className="font-medium text-primary-dark">{order.deliveryFee} ج</p>
                            </div>
                            <div className="md:col-span-2">
                              <p className="text-sm text-primary-dark/60">عنوان التوصيل</p>
                              <p className="font-medium text-primary-dark">{order.address}</p>
                            </div>
                            <div>
                              <p className="text-sm text-primary-dark/60">الوقت المتوقع</p>
                              <p className="font-medium text-primary-dark">{order.estimatedTime}</p>
                            </div>
                          </div>

                          {/* أزرار الإجراءات */}
                          <div className="flex flex-wrap gap-3">
                            {order.status === 'delivered' && !order.rating && (
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-primary-dark">قيم الطلب:</span>
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    key={star}
                                    onClick={() => rateOrder(order.id, star)}
                                    className="text-2xl hover:scale-110 transition-transform"
                                  >
                                    <FaStar className="text-gray-300 hover:text-yellow-400 transition-colors" />
                                  </button>
                                ))}
                              </div>
                            )}
                            {order.rating && (
                              <div className="flex items-center gap-1">
                                <span className="text-sm text-primary-dark">تقييمك:</span>
                                {[...Array(5)].map((_, i) => (
                                  <FaStar key={i} className={i < order.rating ? 'text-yellow-400' : 'text-gray-300'} size={16} />
                                ))}
                              </div>
                            )}
                            <button
                              onClick={() => reorder(order)}
                              className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 text-sm"
                            >
                              إعادة الطلب
                            </button>
                            <button className="bg-primary-green hover:bg-primary-terracotta text-white font-bold px-4 py-2 rounded-xl transition-all duration-300 text-sm flex items-center gap-2">
                              <FaEye />
                              عرض التفاصيل
                            </button>
                            <button className="border border-primary-gold/20 hover:bg-primary-cream text-primary-dark font-bold px-4 py-2 rounded-xl transition-all duration-300 text-sm flex items-center gap-2">
                              <FaPrint />
                              طباعة
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })
          )}
        </div>

        {/* ===== عدد النتائج ===== */}
        <div className="text-center text-sm text-primary-dark/40 mt-6">
          عرض {filteredOrders.length} من {orders.length} طلب
        </div>
      </div>
    </motion.div>
  )
}

export default Orders