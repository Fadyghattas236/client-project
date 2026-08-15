/* eslint-disable no-unused-vars */
// src/pages/Auth/ForgotPassword.jsx
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaEnvelope, FaArrowRight, FaSpinner, FaCheckCircle } from 'react-icons/fa'
import { auth } from '../../api/firebase'
import { sendPasswordResetEmail } from 'firebase/auth'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) {
      setError('يرجى إدخال البريد الإلكتروني')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // ✅ إرسال رابط إعادة تعيين كلمة المرور عبر Firebase
      await sendPasswordResetEmail(auth, email)
      setIsSent(true)
    } catch (err) {
      console.error('Error sending reset email:', err)
      
      // رسائل خطأ مفهومة
      if (err.code === 'auth/user-not-found') {
        setError('لا يوجد حساب مرتبط بهذا البريد الإلكتروني')
      } else if (err.code === 'auth/invalid-email') {
        setError('البريد الإلكتروني غير صحيح')
      } else {
        setError('حدث خطأ. حاول مرة أخرى.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  if (isSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-cream to-white p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCheckCircle className="text-5xl text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-primary-dark">تم الإرسال! 📧</h2>
          <p className="text-primary-dark/60 mt-2">
            تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.
            <br />
            <span className="text-sm text-primary-dark/40">يرجى التحقق من صندوق الوارد (أو مجلد البريد المزعج)</span>
          </p>
          <Link to="/login">
            <button className="mt-6 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-6 py-2 rounded-xl transition-all duration-300">
              العودة إلى تسجيل الدخول
            </button>
          </Link>
        </motion.div>
      </div>
    )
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
              <FaEnvelope className="text-3xl text-primary-gold" />
            </div>
            <h1 className="text-3xl font-bold text-primary-dark">نسيت كلمة المرور</h1>
            <p className="text-primary-dark/60 mt-2">
              أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-primary-dark">البريد الإلكتروني</label>
              <div className="relative">
                <FaEnvelope className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-dark/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="w-full p-3 pr-12 border-2 border-primary-gold/10 rounded-xl focus:border-primary-gold outline-none transition-all duration-300 bg-primary-cream/30"
                  dir="ltr"
                />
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
                  جاري الإرسال...
                </>
              ) : (
                <>
                  إرسال رابط إعادة التعيين
                  <FaArrowRight />
                </>
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-primary-dark/60">
            تذكرت كلمة المرور؟{' '}
            <Link to="/login" className="text-primary-gold hover:text-primary-gold/70 font-bold transition-colors">
              تسجيل الدخول
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default ForgotPassword