/* eslint-disable no-unused-vars */
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect, useContext } from 'react'

// ✅ إنشاء الـ Context
const CartContext = createContext()

// ✅ الـ Provider
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('cart')
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error('Error loading cart:', error)
      return []
    }
  })

  useEffect(() => {
    try {
      const cartData = cart.map(item => ({
        ...item,
        selectedAddons: item.selectedAddons || [],
        addonsList: item.addonsList || [],
      }))
      localStorage.setItem('cart', JSON.stringify(cartData))
    } catch (error) {
      console.error('Error saving cart:', error)
    }
  }, [cart])

  // ===== إنشاء ID فريد للمنتج =====
  const generateUniqueId = (item) => {
    const parts = [
      item.id,
      item.selectedSize?.id || item.size || 'default',
      item.selectedAddons?.map(a => a.id).sort().join('-') || 'none',
      item.spiceLevel || 'medium',
      item.saltLevel || 'normal'
    ]
    return parts.join('_')
  }

  // ===== إضافة منتج =====
  const addToCart = (item) => {
    setCart(prev => {
      const uniqueId = generateUniqueId(item)
      const basePrice = item.basePrice || item.price || 0
      const addonsPrice = item.selectedAddons ? item.selectedAddons.reduce((sum, a) => sum + (a.price || 0), 0) : 0
      const totalItemPrice = basePrice + addonsPrice
      
      const itemWithPrice = {
        ...item,
        uniqueId,
        basePrice,
        addonsPrice,
        itemPrice: totalItemPrice,
        price: totalItemPrice,
        quantity: 1,
        sizeName: item.selectedSize?.name || item.size || 'وسط',
        addonsList: item.selectedAddons || [],
        spiceName: item.spiceLevel || 'وسط',
        saltName: item.saltLevel || 'وسط'
      }

      const existing = prev.find(i => i.uniqueId === uniqueId)
      if (existing) {
        return prev.map(i => 
          i.uniqueId === uniqueId ? { 
            ...i, 
            quantity: i.quantity + 1,
            price: i.itemPrice * (i.quantity + 1)
          } : i
        )
      }
      return [...prev, itemWithPrice]
    })
  }

  // ===== تحديث الكمية =====
  const updateQuantity = (uniqueId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(uniqueId)
      return
    }
    setCart(prev => prev.map(item => {
      if (item.uniqueId === uniqueId) {
        const itemPrice = item.itemPrice || 0
        return { 
          ...item, 
          quantity,
          price: itemPrice * quantity
        }
      }
      return item
    }))
  }

  // ===== حذف منتج =====
  const removeFromCart = (uniqueId) => {
    setCart(prev => prev.filter(item => item.uniqueId !== uniqueId))
  }

  // ===== تفريغ السلة =====
  const clearCart = () => {
    setCart([])
  }

  // ===== حساب الإجماليات =====
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + (item.price || 0), 0)

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  )
}

// ✅ الـ Hook هنا في نفس الملف
export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export default CartContext