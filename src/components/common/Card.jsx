/* eslint-disable no-unused-vars */
import React from 'react'
import { motion } from 'framer-motion'

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  onClick = null,
  image = null,
  title = null,
  subtitle = null,
  footer = null,
  imageClassName = '',
  bodyClassName = '',
  footerClassName = '',
  ...props 
}) => {
  return (
    <motion.div
      whileHover={hover ? { 
        scale: 1.03, 
        y: -8,
        transition: { duration: 0.3 }
      } : {}}
      whileTap={hover ? { scale: 0.97 } : {}}
      onClick={onClick}
      className={`
        bg-white rounded-2xl shadow-lg overflow-hidden 
        border-2 border-primary-green hover:border-primary-gold 
        transition-all duration-300
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {/* الصورة */}
      {image && (
        <div className="overflow-hidden">
          <img 
            src={image} 
            alt={title || 'Card image'} 
            className={`
              w-full object-cover 
              hover:scale-105 transition-transform duration-500
              ${imageClassName || 'h-48'}
            `}
          />
        </div>
      )}

      {/* المحتوى */}
      <div className={`p-4 ${bodyClassName}`}>
        {title && (
          <h3 className="text-xl font-bold text-primary-dark mb-1">
            {title}
          </h3>
        )}
        {subtitle && (
          <p className="text-primary-dark/70 text-sm mb-2">
            {subtitle}
          </p>
        )}
        {children}
      </div>

      {/* الفوتر */}
      {footer && (
        <div className={`px-4 py-3 bg-primary-cream/50 border-t border-primary-gold/20 ${footerClassName}`}>
          {footer}
        </div>
      )}
    </motion.div>
  )
}

export default Card