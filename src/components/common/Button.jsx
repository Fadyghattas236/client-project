/* eslint-disable no-unused-vars */
import React from 'react'
import { motion } from 'framer-motion'

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  type = 'button',
  disabled = false,
  loading = false,
  icon = null,
  ...props 
}) => {
  // أنماط مختلفة للأزرار
  const variants = {
    primary: 'bg-primary-green hover:bg-primary-terracotta text-white shadow-lg hover:shadow-xl',
    gold: 'bg-primary-gold hover:bg-primary-dark text-white shadow-lg hover:shadow-xl',
    outline: 'border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl',
    success: 'bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl',
    ghost: 'hover:bg-primary-green/10 text-primary-dark hover:text-primary-green',
  }

  // حجم الزر
  const sizes = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg',
  }

  // تحديد الحجم الافتراضي
  const sizeClass = sizes['md'] // يمكن تغييره لـ sm أو lg حسب الحاجة

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      type={type}
      disabled={disabled || loading}
      className={`
        ${variants[variant] || variants.primary}
        ${sizeClass}
        font-bold rounded-xl transition-all duration-300
        flex items-center justify-center gap-2
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        // دوران أثناء التحميل
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
        />
      ) : (
        <>
          {icon && <span className="flex items-center">{icon}</span>}
          {children}
        </>
      )}
    </motion.button>
  )
}

export default Button