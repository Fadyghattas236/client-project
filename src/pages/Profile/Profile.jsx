/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
// src/pages/Profile/Profile.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, 
  FaCalendarAlt, FaEdit, FaCamera, FaShoppingBag,
  FaStar, FaWallet, FaStore, FaHeart, FaShare,
  FaFacebook, FaTwitter, FaWhatsapp, FaCopy, FaChartLine,
  FaCheckCircle, FaSpinner, FaArrowLeft,
  FaUtensils, FaTruck, FaClock, FaUserCircle,
  FaSave, FaTimes
} from 'react-icons/fa'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../contexts/CartContext'
import FadeIn from '../../components/animations/FadeIn'
import { 
  getUserStats, 
  updateUserProfile,
  getUserOrders,
  getUserFavorites,
  getUserReviews,
  getUserLoyaltyPoints
} from '../../api/firestore'
import { uploadProfileImage } from '../../api/storage' // ← استخدم storage بدل cloudinary
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../api/firebase'
import { uploadImageToCloudinary } from '../../api/cloudinary';

const Profile = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  
  // ===== حالة التحميل =====
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  
  // ===== بيانات المستخدم =====
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    joinDate: '',
    avatar: null,
    bio: 'عاشق للأكل المنزلي 👨‍🍳 | أبحث دائماً عن أفضل المطابخ'
  })

  // ===== بيانات إحصائيات من Firebase =====
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalReviews: 0,
    loyaltyPoints: 0,
    favoriteKitchen: '',
    favoriteMeal: '',
    tier: 'فضي'
  })

  // ===== بيانات إضافية =====
  const [orders, setOrders] = useState([])
  const [favorites, setFavorites] = useState([])
  const [reviews, setReviews] = useState([])
  const [loyaltyHistory, setLoyaltyHistory] = useState([])

  // ===== جلب البيانات من Firebase =====
  const fetchUserData = useCallback(async () => {
    if (!user) {
      navigate('/login')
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
          joinDate: data.createdAt?.toDate?.().toLocaleDateString('ar-EG') || 
                    user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('ar-EG') : '',
          avatar: data.avatar || user.photoURL || null,
          bio: data.bio || 'عاشق للأكل المنزلي 👨‍🍳 | أبحث دائماً عن أفضل المطابخ'
        })
      } else {
        // لو مفيش بيانات في Firestore، استخدم بيانات Auth
        setUserData({
          name: user.displayName || '',
          email: user.email || '',
          phone: user.phoneNumber || '',
          address: '',
          joinDate: user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('ar-EG') : '',
          avatar: user.photoURL || null,
          bio: 'عاشق للأكل المنزلي 👨‍🍳 | أبحث دائماً عن أفضل المطابخ'
        })
      }

      // جلب الإحصائيات
      const statsRes = await getUserStats(user.uid)
      if (statsRes.success) {
        setStats({
          totalOrders: statsRes.data.totalOrders || 0,
          totalReviews: statsRes.data.totalReviews || 0,
          loyaltyPoints: statsRes.data.loyaltyPoints || 0,
          favoriteKitchen: statsRes.data.mostOrderedKitchen || '',
          favoriteMeal: statsRes.data.favoriteMeal || '',
          tier: statsRes.data.tier || 'فضي'
        })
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
  }, [user, navigate])

  useEffect(() => {
    fetchUserData()
  }, [fetchUserData])

  // ===== رفع صورة البروفايل باستخدام Firebase Storage =====
// src/pages/Profile/Profile.jsx

// ===== رفع صورة البروفايل =====
const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // تحقق من حجم الصورة
  if (file.size > 5 * 1024 * 1024) {
    alert('❌ حجم الصورة كبير جداً. الحد الأقصى 5MB');
    return;
  }

  if (!file.type.startsWith('image/')) {
    alert('❌ من فضلك اختر صورة فقط');
    return;
  }

  setIsUploading(true);
  try {
    // تحويل الصورة إلى Base64
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Image = event.target.result;
      
      // حفظ الصورة كـ Base64 في Firestore
      const result = await updateUserProfile(user.uid, {
        avatar: base64Image
      });
      
      if (result.success) {
        setUserData({ ...userData, avatar: base64Image });
        alert('✅ تم تحديث الصورة بنجاح');
        await fetchUserData();
      } else {
        alert('❌ فشل حفظ الصورة في قاعدة البيانات');
      }
      setIsUploading(false);
    };
    reader.onerror = () => {
      alert('❌ فشل قراءة الملف');
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  } catch (error) {
    console.error('Error:', error);
    alert('❌ حدث خطأ');
    setIsUploading(false);
  }
};

  // ===== حفظ التعديلات =====
  const handleSave = async () => {
    setIsSaving(true)
    try {
      const result = await updateUserProfile(user.uid, {
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        address: userData.address,
        bio: userData.bio
      })

      if (result.success) {
        setIsEditing(false)
        alert('✅ تم حفظ التغييرات بنجاح')
        // تحديث الإحصائيات
        await fetchUserData()
      } else {
        alert('❌ فشل حفظ التغييرات: ' + (result.error || 'خطأ غير معروف'))
      }
    } catch (error) {
      console.error('Error saving profile:', error)
      alert('❌ حدث خطأ أثناء حفظ التغييرات')
    } finally {
      setIsSaving(false)
    }
  }

  // ===== نسخ البريد الإلكتروني =====
  const copyEmail = () => {
    navigator.clipboard.writeText(userData.email)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  // ===== مشاركة البروفايل =====
  const shareProfile = () => {
    if (navigator.share) {
      navigator.share({
        title: 'ماي سفرة',
        text: `تعرف على ${userData.name} على ماي سفرة`,
        url: window.location.href
      })
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <FaSpinner className="text-primary-gold text-4xl animate-spin" />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-primary-cream py-8 px-4"
    >
      <div className="max-w-4xl mx-auto">
        {/* ===== زر العودة ===== */}
        <Link to="/" className="inline-flex items-center gap-2 text-primary-dark hover:text-primary-green transition-colors font-medium mb-6">
          <FaArrowLeft />
          العودة للرئيسية
        </Link>

        {/* ===== الكارد الرئيسي ===== */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* ===== غلاف البروفايل ===== */}
          <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-r from-primary-gold/30 to-primary-terracotta/30">
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/50 to-transparent" />
            
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-gold/30 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-terracotta/30 rounded-full blur-3xl" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-green/20 rounded-full blur-3xl" />
            </div>

            {/* معلومات إضافية على الغلاف */}
            <div className="absolute bottom-4 left-6 right-6 text-white flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80">عضو منذ {userData.joinDate}</p>
                <p className="text-xs opacity-60">🏅 عضوية {stats.tier}</p>
              </div>
              <div className="flex items-center gap-2 bg-black/30 px-3 py-1 rounded-full">
                <FaStar className="text-yellow-400" />
                <span className="text-sm">{stats.totalReviews} تقييم</span>
              </div>
            </div>
          </div>

          {/* ===== صورة البروفايل ===== */}
          <div className="relative px-6 -mt-16">
            <div className="flex justify-center">
              <div className="relative group">
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-primary-cream">
                  {userData.avatar ? (
                    <img src={userData.avatar} alt={userData.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary-gold/30 to-primary-terracotta/30 flex items-center justify-center">
                      <span className="text-4xl md:text-5xl font-bold text-primary-dark">{userData.name?.[0] || 'م'}</span>
                    </div>
                  )}
                </div>

                {/* زر تغيير الصورة */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 p-1.5 md:p-2 bg-primary-gold rounded-full hover:bg-primary-gold/90 transition-all shadow-lg hover:scale-110"
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <FaSpinner className="text-primary-dark animate-spin" size={12} />
                  ) : (
                    <FaCamera className="text-primary-dark" size={12} />
                  )}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />

                {isUploading && (
                  <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                    <FaSpinner className="text-white text-3xl animate-spin" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ===== المحتوى ===== */}
          <div className="pt-6 pb-8 px-6 md:px-8">
            {/* ===== معلومات المستخدم ===== */}
            <div className="text-center border-b border-primary-gold/10 pb-6">
              <div className="flex items-center justify-center gap-2">
                <h1 className="text-2xl md:text-3xl font-bold text-primary-dark">
                  {userData.name || 'مستخدم'}
                </h1>
                {isEditing && (
                  <span className="text-xs bg-primary-gold/20 text-primary-dark px-2 py-1 rounded-full">
                    جاري التعديل
                  </span>
                )}
              </div>
              <p className="text-primary-dark/60 text-sm md:text-base mt-1">{userData.bio}</p>
              <div className="flex flex-wrap items-center justify-center gap-4 mt-2 text-sm">
                <span className="flex items-center gap-1 text-primary-dark/40">
                  <FaCalendarAlt className="text-primary-gold" />
                  عضو منذ {userData.joinDate || 'غير محدد'}
                </span>
                <span className="flex items-center gap-1 text-primary-dark/40">
                  <FaWallet className="text-primary-gold" />
                  {stats.loyaltyPoints} نقطة ولاء
                </span>
                <span className="text-sm bg-primary-gold/20 text-primary-dark px-3 py-1 rounded-full font-normal">
                  🏅 عضوية {stats.tier}
                </span>
              </div>
            </div>

            {/* ===== شبكة المعلومات ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
              {/* معلومات الاتصال */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-primary-dark flex items-center gap-2">
                  <FaUser className="text-primary-gold" />
                  معلومات الاتصال
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-primary-cream/50 rounded-xl hover:bg-primary-cream transition-colors group">
                    <FaEnvelope className="text-primary-gold" />
                    {isEditing ? (
                      <input
                        type="email"
                        value={userData.email}
                        onChange={(e) => setUserData({...userData, email: e.target.value})}
                        className="flex-1 bg-transparent border-b border-primary-gold/30 focus:border-primary-gold outline-none text-primary-dark"
                      />
                    ) : (
                      <span className="text-primary-dark">{userData.email}</span>
                    )}
                    <button
                      onClick={copyEmail}
                      className="mr-auto text-primary-dark/30 hover:text-primary-gold transition-colors relative"
                    >
                      {isCopied ? <FaCheckCircle className="text-green-500" /> : <FaCopy />}
                      {isCopied && (
                        <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary-dark text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap">
                          تم النسخ!
                        </span>
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-primary-cream/50 rounded-xl">
                    <FaPhone className="text-primary-gold" />
                    {isEditing ? (
                      <input
                        type="tel"
                        value={userData.phone}
                        onChange={(e) => setUserData({...userData, phone: e.target.value})}
                        className="flex-1 bg-transparent border-b border-primary-gold/30 focus:border-primary-gold outline-none text-primary-dark"
                      />
                    ) : (
                      <span className="text-primary-dark">{userData.phone || 'غير محدد'}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-primary-cream/50 rounded-xl">
                    <FaMapMarkerAlt className="text-primary-terracotta" />
                    {isEditing ? (
                      <textarea
                        value={userData.address}
                        onChange={(e) => setUserData({...userData, address: e.target.value})}
                        className="flex-1 bg-transparent border-b border-primary-gold/30 focus:border-primary-gold outline-none text-primary-dark resize-none h-10"
                      />
                    ) : (
                      <span className="text-primary-dark">{userData.address || 'غير محدد'}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* إحصائيات سريعة */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-primary-dark flex items-center gap-2">
                  <FaChartLine className="text-primary-gold" />
                  إحصائياتي
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
                    <FaShoppingBag className="text-2xl text-blue-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-primary-dark">{stats.totalOrders}</p>
                    <p className="text-xs text-primary-dark/60">طلب</p>
                  </div>
                  <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-4 text-center">
                    <FaStar className="text-2xl text-yellow-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-primary-dark">{stats.totalReviews}</p>
                    <p className="text-xs text-primary-dark/60">تقييم</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center">
                    <FaWallet className="text-2xl text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-primary-dark">{stats.loyaltyPoints}</p>
                    <p className="text-xs text-primary-dark/60">نقطة</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center">
                    <FaStore className="text-2xl text-purple-500 mx-auto mb-2" />
                    <p className="text-sm font-bold text-primary-dark truncate">{stats.favoriteKitchen || 'لا يوجد'}</p>
                    <p className="text-xs text-primary-dark/60">المطبخ المفضل</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ===== أقسام إضافية ===== */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6 border-t border-primary-gold/10">
              <FadeIn>
                <Link to="/orders" className="block">
                  <div className="bg-primary-cream/30 rounded-2xl p-4 hover:bg-primary-cream transition-all hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-gold/20 rounded-xl flex items-center justify-center">
                        <FaShoppingBag className="text-primary-gold" />
                      </div>
                      <div>
                        <p className="font-bold text-primary-dark">طلباتي</p>
                        <p className="text-xs text-primary-dark/40">{stats.totalOrders} طلب</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>

              <FadeIn delay={0.1}>
                <Link to="/user?tab=favorites" className="block">
                  <div className="bg-primary-cream/30 rounded-2xl p-4 hover:bg-primary-cream transition-all hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                        <FaHeart className="text-red-400" />
                      </div>
                      <div>
                        <p className="font-bold text-primary-dark">المفضلة</p>
                        <p className="text-xs text-primary-dark/40">{favorites.length} وجبة</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>

              <FadeIn delay={0.2}>
                <Link to="/user?tab=loyalty" className="block">
                  <div className="bg-primary-cream/30 rounded-2xl p-4 hover:bg-primary-cream transition-all hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                        <FaWallet className="text-green-500" />
                      </div>
                      <div>
                        <p className="font-bold text-primary-dark">نقاط الولاء</p>
                        <p className="text-xs text-primary-dark/40">{stats.loyaltyPoints} نقطة</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            </div>

            {/* ===== أزرار التحكم ===== */}
            <div className="pt-6 border-t border-primary-gold/10 flex flex-wrap justify-center gap-4">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-8 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? <FaSpinner className="animate-spin" /> : <FaSave />}
                    {isSaving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      fetchUserData()
                    }}
                    className="bg-gray-200 hover:bg-gray-300 text-primary-dark font-bold px-8 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105"
                  >
                    <FaTimes />
                    إلغاء
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-8 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    <FaEdit />
                    تعديل الملف الشخصي
                  </button>
                  <button
                    onClick={shareProfile}
                    className="bg-primary-green hover:bg-primary-terracotta text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    <FaShare />
                    مشاركة
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ===== روابط التواصل الاجتماعي ===== */}
        <div className="flex justify-center gap-4 mt-8">
          <a href="#" className="p-3 rounded-full bg-[#1877F2] text-white hover:scale-110 transition-transform">
            <FaFacebook />
          </a>
          <a href="#" className="p-3 rounded-full bg-[#1DA1F2] text-white hover:scale-110 transition-transform">
            <FaTwitter />
          </a>
          <a href="#" className="p-3 rounded-full bg-[#25D366] text-white hover:scale-110 transition-transform">
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default Profile