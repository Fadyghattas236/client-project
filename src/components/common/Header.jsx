/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiShoppingCart, 
  FiUser, 
  FiLogIn, 
  FiLogOut,
  FiMenu,
  FiX,
  FiFacebook,
  FiUserPlus,
  FiChevronDown,
  FiLayout
} from 'react-icons/fi'
import { FaFacebookF, FaCrown, FaUtensils } from 'react-icons/fa'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../contexts/CartContext'
import { NavLinks } from '../../constants/navigation'
import CartSidebar from './CartSidebar'
import logo from '/images/logo.png'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { user, logout, userRole } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const dropdownRef = useRef(null)

  // إغلاق الـ dropdown عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsDropdownOpen(false)
  }

  // ===== دوال الداشبورد حسب الدور =====
  const getDashboardPath = () => {
    // لو مفيش user، يروح للـ login
    if (!user) return '/login'
    
    switch(userRole) {
      case 'admin':
        return '/admin'        // ← مسار الأدمن
      case 'chef':
        return '/chef'         // ← مسار الشيف
      default:
        return '/user'         // ← مسار المستخدم (ده كان غلط)
    }
  }

  const getDashboardIcon = () => {
    switch(userRole) {
      case 'admin': return <FaCrown className="text-yellow-400" />
      case 'chef': return <FaUtensils className="text-primary-gold" />
      default: return <FiLayout className="text-primary-gold" />
    }
  }

  const getDashboardLabel = () => {
    switch(userRole) {
      case 'admin': return 'لوحة الأدمن'
      case 'chef': return 'لوحة الشيف'
      default: return 'لوحة المستخدم'
    }
  }

  // ===== التحقق من وجود userRole =====
  const isUserLoggedIn = !!user
  const dashboardPath = getDashboardPath()

  return (
    <>
      <header className="bg-primary-cream shadow-md border-b-4 border-primary-gold sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* ===== اللوجو ===== */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ 
                  scale: 1.15,
                  rotate: -8,
                  transition: { 
                    duration: 0.3,
                    type: "spring",
                    stiffness: 300
                  }
                }}
                whileTap={{ scale: 0.9 }}
                className="relative"
              >
                <div className="absolute -inset-3 bg-gradient-to-r from-primary-gold/30 via-primary-terracotta/20 to-primary-gold/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <motion.div 
                  className="absolute -inset-2 rounded-full border-2 border-primary-gold/0 group-hover:border-primary-gold/60 transition-all duration-500"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
                
                <img 
                  src={logo} 
                  alt="ماي سفرة" 
                  className="w-20 h-20 object-contain relative z-10 drop-shadow-md group-hover:drop-shadow-2xl transition-all duration-300"
                />
              </motion.div>
              
              <span className="text-2xl font-bold text-primary-green hidden sm:block group-hover:text-primary-terracotta transition-colors duration-300">
                ماي <span className="text-primary-gold group-hover:text-primary-green transition-colors duration-300">سفرة</span>
              </span>
            </Link>

            {/* ===== الروابط (Desktop) ===== */}
            <nav className="hidden lg:flex items-center gap-1">
              {NavLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-primary-dark hover:text-primary-green hover:bg-primary-green/10 transition-all duration-300 font-medium relative group"
                >
                  <link.icon size={18} />
                  <span>{link.name}</span>
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* ===== الأيقونات ===== */}
            <div className="flex items-center gap-3">
              {/* ===== زر الداشبورد ===== */}
              {isUserLoggedIn && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={dashboardPath}
                    className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary-gold/10 hover:bg-primary-gold/30 text-primary-dark rounded-xl transition-all duration-300 font-medium border border-primary-gold/20 hover:border-primary-gold"
                  >
                    {getDashboardIcon()}
                    <span className="text-sm font-bold">{getDashboardLabel()}</span>
                  </Link>
                </motion.div>
              )}

              {/* أيقونة فيسبوك */}
              <motion.a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-[#1877F2] text-white hover:bg-[#0d65d9] hover:shadow-lg transition-all duration-300"
              >
                <FaFacebookF size={16} />
              </motion.a>

              {/* ===== عربة التسوق ===== */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 rounded-full hover:bg-primary-green/10 transition-all duration-300"
              >
                <FiShoppingCart size={24} className="text-primary-dark hover:text-primary-green transition-colors" />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-primary-terracotta text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </button>

              {/* ===== أيقونة المستخدم مع Dropdown ===== */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 p-2 rounded-full hover:bg-primary-green/10 transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-full bg-primary-green text-white flex items-center justify-center font-bold text-sm group-hover:bg-primary-terracotta transition-colors">
                    {user ? (
                      user.displayName?.[0] || user.email?.[0] || 'U'
                    ) : (
                      <FiUser size={18} />
                    )}
                  </div>
                  <FiChevronDown 
                    size={16} 
                    className={`text-primary-dark transition-transform duration-300 ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* ===== Dropdown Menu ===== */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-primary-gold/20 overflow-hidden"
                    >
                      {user ? (
                        // ===== قائمة المستخدم المسجل =====
                        <div>
                          <div className="px-4 py-3 bg-primary-cream/50 border-b border-primary-gold/20">
                            <p className="font-bold text-primary-dark">
                              {user.displayName || 'مستخدم'}
                            </p>
                            <p className="text-sm text-primary-dark/60 truncate">
                              {user.email}
                            </p>
                            <span className="text-xs text-primary-gold font-bold">
                              {userRole === 'admin' ? '👑 أدمن' : 
                               userRole === 'chef' ? '👨‍🍳 شيف' : 
                               '👤 مستخدم'}
                            </span>
                          </div>
                          <div className="py-2">
                            {/* ===== رابط الداشبورد في الـ Dropdown ===== */}
                            <Link
                              to={dashboardPath}
                              onClick={() => setIsDropdownOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 hover:bg-primary-gold/10 text-primary-dark hover:text-primary-gold transition-colors border-b border-primary-gold/10"
                            >
                              {getDashboardIcon()}
                              <span>{getDashboardLabel()}</span>
                            </Link>

                            <Link
                              to="/profile"
                              onClick={() => setIsDropdownOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 hover:bg-primary-green/10 text-primary-dark hover:text-primary-green transition-colors"
                            >
                              <FiUser size={18} />
                              <span>الملف الشخصي</span>
                            </Link>
                            <Link
                              to="/orders"
                              onClick={() => setIsDropdownOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 hover:bg-primary-green/10 text-primary-dark hover:text-primary-green transition-colors"
                            >
                              <FiShoppingCart size={18} />
                              <span>طلباتي</span>
                            </Link>
                            <hr className="my-1 border-primary-gold/20" />
                            <button
                              onClick={handleLogout}
                              className="flex items-center gap-3 px-4 py-2.5 w-full text-right hover:bg-red-50 text-red-500 hover:text-red-600 transition-colors"
                            >
                              <FiLogOut size={18} />
                              <span>تسجيل الخروج</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        // ===== قائمة الزائر =====
                        <div className="py-2">
                          <Link
                            to="/login"
                            onClick={() => setIsDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-primary-green/10 text-primary-dark hover:text-primary-green transition-colors"
                          >
                            <FiLogIn size={18} />
                            <span>تسجيل الدخول</span>
                          </Link>
                          <Link
                            to="/register"
                            onClick={() => setIsDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-primary-green/10 text-primary-dark hover:text-primary-green transition-colors"
                          >
                            <FiUserPlus size={18} />
                            <span>إنشاء حساب جديد</span>
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ===== زر القائمة للموبايل ===== */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-full hover:bg-primary-green/10 transition-all duration-300"
              >
                {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>

          {/* ===== القائمة المتنقلة (Mobile) ===== */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden mt-4 pt-4 border-t border-primary-gold/30 overflow-hidden"
              >
                <div className="flex flex-col gap-1">
                  {NavLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary-green/10 text-primary-dark hover:text-primary-green transition-all"
                    >
                      <link.icon size={20} />
                      <span className="font-medium">{link.name}</span>
                    </Link>
                  ))}
                  
                  <hr className="my-2 border-primary-gold/20" />
                  
                  {/* ===== روابط الموبايل ===== */}
                  {user ? (
                    <>
                      {/* ===== رابط الداشبورد في الموبايل ===== */}
                      <Link
                        to={dashboardPath}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-gold/10 hover:bg-primary-gold/20 text-primary-dark transition-all"
                      >
                        {getDashboardIcon()}
                        <span className="font-medium">{getDashboardLabel()}</span>
                      </Link>

                      <Link
                        to="/profile"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary-green/10 text-primary-dark hover:text-primary-green transition-all"
                      >
                        <FiUser size={20} />
                        <span className="font-medium">الملف الشخصي</span>
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary-green/10 text-primary-dark hover:text-primary-green transition-all"
                      >
                        <FiShoppingCart size={20} />
                        <span className="font-medium">طلباتي</span>
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout()
                          setIsMobileMenuOpen(false)
                        }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-500 transition-all"
                      >
                        <FiLogOut size={20} />
                        <span className="font-medium">تسجيل الخروج</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-green text-white hover:bg-primary-terracotta transition-all"
                      >
                        <FiLogIn size={20} />
                        <span className="font-medium">تسجيل الدخول</span>
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-white transition-all"
                      >
                        <FiUserPlus size={20} />
                        <span className="font-medium">إنشاء حساب</span>
                      </Link>
                    </>
                  )}

                  <hr className="my-2 border-primary-gold/20" />
                  
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#1877F2]/10 text-[#1877F2] transition-all"
                  >
                    <FaFacebookF size={20} />
                    <span className="font-medium">فيسبوك</span>
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* ===== سايدبار السلة ===== */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </>
  )
}

export default Header