/* eslint-disable no-unused-vars */
// src/components/common/Loader.jsx
import React from 'react'
import { motion } from 'framer-motion'

const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-[200px]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-primary-gold border-t-transparent rounded-full"
      />
    </div>
  )
}

export default Loader // <-- تأكد من وجود هذا السطر