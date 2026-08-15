/* eslint-disable no-unused-vars */
// src/pages/Auth/Login.jsx
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FaEnvelope, FaLock, FaEye, FaEyeSlash, 
  FaArrowRight, FaGoogle, FaSpinner
} from 'react-icons/fa'
import { useAuth } from '../../hooks/useAuth'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.email || !formData.password) {
      setError('يرجى ملء جميع الحقول')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      await login(formData.email, formData.password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'فشل تسجيل الدخول. حاول مرة أخرى.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-cream to-white p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-primary-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-primary-gold">م</span>
            </div>
            <h1 className="text-3xl font-bold text-primary-dark">مرحباً بعودتك</h1>
            <p className="text-primary-dark/60 mt-2">سجل دخولك للاستمرار</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-primary-dark">البريد الإلكتروني</label>
              <div className="relative">
                <FaEnvelope className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-dark/40" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full p-3 pr-12 border-2 border-primary-gold/10 rounded-xl focus:border-primary-gold outline-none transition-all duration-300 bg-primary-cream/30"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-primary-dark">كلمة المرور</label>
              <div className="relative">
                <FaLock className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-dark/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full p-3 pr-12 border-2 border-primary-gold/10 rounded-xl focus:border-primary-gold outline-none transition-all duration-300 bg-primary-cream/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-dark/40 hover:text-primary-gold transition-colors"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-500 text-sm"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  جاري تسجيل الدخول...
                </>
              ) : (
                <>
                  تسجيل الدخول
                  <FaArrowRight />
                </>
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-primary-dark/60">
            ليس لديك حساب؟{' '}
            <Link to="/register" className="text-primary-gold hover:text-primary-gold/70 font-bold transition-colors">
              إنشاء حساب جديد
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Login