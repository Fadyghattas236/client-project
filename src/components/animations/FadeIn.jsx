import React from 'react'
import { motion } from 'framer-motion'

const FadeIn = ({ 
  children, 
  delay = 0, 
  duration = 0.6,
  direction = 'up',
  distance = 50,
  scale = 0.9,
  rotate = 0,
  className = '',
  once = true,
  staggerChildren = false,
  ...props 
}) => {
  const directions = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { y: 0, x: distance },
    right: { y: 0, x: -distance },
    none: { y: 0, x: 0 },
  }

  const directionOffset = directions[direction] || directions.up

  // ✅ تعريف childVariants
  const childVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      }
    },
  }

  const variants = {
    hidden: {
      opacity: 0,
      scale: scale,
      rotate: rotate,
      ...directionOffset,
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      y: 0,
      x: 0,
      transition: {
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1],
        // ✅ استخدام staggerChildren مع childVariants
        staggerChildren: staggerChildren ? 0.15 : 0,
      },
    },
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: once, amount: 0.1 }}
      variants={variants}
      className={className}
      {...props}
    >
      {/* ✅ تطبيق childVariants على الأطفال */}
      {React.Children.map(children, (child) => (
        <motion.div variants={childVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}

export default FadeIn