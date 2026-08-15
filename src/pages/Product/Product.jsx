/* eslint-disable no-unused-vars */
// src/pages/Product/Product.jsx
import React, { useState, useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaStar, FaClock, FaTruck, FaPhone, FaMapMarkerAlt, 
  FaChevronLeft, FaChevronRight, FaPlay, FaPause,
  FaInstagram, FaFacebook, FaWhatsapp, FaArrowRight,
  FaUserCheck, FaQuoteRight, FaTags, FaFire, FaUtensils,
  FaSearch, FaFilter, FaArrowLeft, FaPlus, FaMinus,
  FaShoppingCart, FaCheck, FaHeart, FaShare, FaPrint,
  FaWeightHanging, FaRuler, FaInfoCircle, FaLeaf,
  FaPepperHot, FaRegSnowflake, FaOilCan, FaEgg, FaCheese
} from 'react-icons/fa'
import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'
import FadeIn from '../../components/animations/FadeIn'
import { allKitchens } from '../../data/kitchensData'

const Product = () => {
  const { kitchenId, productId } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { user } = useAuth()
  
  // ===== حالة المنتج =====
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedAddons, setSelectedAddons] = useState([])
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [spiceLevel, setSpiceLevel] = useState('medium')
  const [saltLevel, setSaltLevel] = useState('normal')
  const [isAddedToCart, setIsAddedToCart] = useState(false)
  const [showCartPopup, setShowCartPopup] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  
  // ===== جلب بيانات المنتج والمطبخ =====
  const kitchenData = allKitchens.find(k => k.id === parseInt(kitchenId))
  
  // بيانات المنتج (مؤقتة - هتجي من الـ API بعدين)
  const productData = {
    id: parseInt(productId) || 1,
    name: 'مكرونة بشاميل',
    description: 'مكرونة بشاميل لذيذة باللحم المفروم والجبنة الموتزاريلا. وصفة منزلية بطعم مميز.',
    price: 120,
    category: 'مأكولات رئيسية',
    image: '/images/product1.jpg',
    gallery: [
      '/images/product1.jpg',
      '/images/product2.jpg',
      '/images/product3.jpg',
      '/images/product4.jpg'
    ],
    weight: '500 جرام',
    servings: '2-3 أشخاص',
    prepTime: '45 دقيقة',
    cookingTime: '30 دقيقة',
    calories: 450,
    ingredients: [
      { name: 'مكرونة', amount: '500 جرام' },
      { name: 'لحم مفروم', amount: '400 جرام' },
      { name: 'بشاميل', amount: '2 كوب' },
      { name: 'جبنة موتزاريلا', amount: '200 جرام' },
      { name: 'بصل', amount: '1 حبة' },
      { name: 'طماطم', amount: '2 حبة' },
      { name: 'توابل', amount: 'حسب الرغبة' }
    ],
    sizes: [
      { id: 'small', name: 'صغير', price: 80, weight: '250 جرام', servings: '1 شخص' },
      { id: 'medium', name: 'وسط', price: 120, weight: '500 جرام', servings: '2-3 أشخاص' },
      { id: 'large', name: 'كبير', price: 180, weight: '750 جرام', servings: '4-5 أشخاص' }
    ],
    addons: [
      { id: 'cheese', name: 'جبنة موتزاريلا إضافية', price: 15, icon: <FaCheese /> },
      { id: 'meat', name: 'لحم مفروم إضافي', price: 20, icon: <FaUtensils /> },
      { id: 'egg', name: 'بيض إضافي', price: 10, icon: <FaEgg /> },
      { id: 'oil', name: 'زيت زيتون', price: 8, icon: <FaOilCan /> }
    ],
    spiceLevels: [
      { id: 'none', name: 'بدون شطة', icon: <FaPepperHot className="text-green-500" /> },
      { id: 'mild', name: 'شطة خفيفة', icon: <FaPepperHot className="text-yellow-500" /> },
      { id: 'medium', name: 'شطة وسط', icon: <FaPepperHot className="text-orange-500" /> },
      { id: 'hot', name: 'شطة حارة', icon: <FaPepperHot className="text-red-500" /> }
    ],
    saltLevels: [
      { id: 'low', name: 'ملح خفيف' },
      { id: 'normal', name: 'ملح وسط' },
      { id: 'high', name: 'ملح زايد' }
    ]
  }

  // ===== حساب السعر الإجمالي =====
  const calculateTotal = () => {
    // ✅ السعر الأساسي (من المقاس المختار أو السعر الافتراضي)
    let total = selectedSize?.price || productData.price || 0
    
    // ✅ إضافة سعر الإضافات المختارة
    selectedAddons.forEach(addonId => {
      const addon = productData.addons.find(a => a.id === addonId)
      if (addon) total += addon.price
    })
    
    // ✅ ضرب في الكمية
    return total * quantity
  }

// ===== إضافة للسلة =====
const handleAddToCart = () => {
  const totalPrice = calculateTotal()
  const itemPrice = totalPrice / quantity  // سعر القطعة الواحدة
  
  // ✅ بناء كائن المنتج مع كل التفاصيل
  const cartItem = {
    id: productData.id,
    name: productData.name,
    basePrice: selectedSize?.price || productData.price,
    price: itemPrice,  // سعر القطعة الواحدة
    quantity: quantity,
    selectedSize: selectedSize,  // ✅ المقاس المختار
    selectedAddons: selectedAddons.map(id => productData.addons.find(a => a.id === id)).filter(Boolean),  // ✅ الإضافات
    spiceLevel: spiceLevel,
    saltLevel: saltLevel,
    specialInstructions: specialInstructions,
    image: productData.image,
    kitchen: kitchenData?.name || 'مطبخ',
    // ✅ للتوافق مع الـ Cart
    size: selectedSize?.name || 'وسط',
    addons: selectedAddons.map(id => productData.addons.find(a => a.id === id)).filter(Boolean)
  }
  
  addToCart(cartItem)
  setIsAddedToCart(true)
  setShowCartPopup(true)
  
  setTimeout(() => {
    setShowCartPopup(false)
    setIsAddedToCart(false)
  }, 3000)
}

  // ===== معرض الصور =====
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productData.gallery.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productData.gallery.length) % productData.gallery.length)
  }

  // ===== التحكم في الكمية =====
  const increaseQuantity = () => {
    setQuantity(prev => prev + 1)
  }

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1)
    }
  }

  // ===== اختيار المقاس =====
  const handleSizeSelect = (size) => {
    setSelectedSize(size)
  }

  // ===== اختيار الإضافات =====
  const handleAddonToggle = (addonId) => {
    setSelectedAddons(prev => {
      if (prev.includes(addonId)) {
        return prev.filter(id => id !== addonId)
      } else {
        return [...prev, addonId]
      }
    })
  }

  // ===== لو المطبخ مش موجود =====
  if (!kitchenData) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-primary-dark">المطبخ غير موجود</h2>
        <p className="text-primary-dark/60 mt-2">عذراً، المطبخ الذي تبحث عنه غير موجود</p>
        <Link to="/kitchens" className="inline-block mt-4 bg-primary-green text-white font-bold px-6 py-2 rounded-xl hover:bg-primary-terracotta transition-colors">
          العودة للمطابخ
        </Link>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* ===== زر العودة ===== */}
      <div className="flex items-center justify-between">
        <Link to={`/menu/${kitchenId}`} className="inline-flex items-center gap-2 text-primary-dark hover:text-primary-green transition-colors font-medium">
          <FaArrowLeft />
          العودة إلى المنيو
        </Link>
        <div className="flex gap-2">
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="p-2 rounded-full hover:bg-primary-cream transition-colors"
          >
            <FaHeart className={`text-xl ${isWishlisted ? 'text-red-500' : 'text-primary-dark/40'}`} />
          </button>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="p-2 rounded-full hover:bg-primary-cream transition-colors"
          >
            <FaStar className={`text-xl ${isLiked ? 'text-yellow-400' : 'text-primary-dark/40'}`} />
          </button>
        </div>
      </div>

      {/* ===== القسم الرئيسي: صورة + معلومات ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ===== معرض الصور ===== */}
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl bg-primary-cream/30">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImageIndex}
                src={productData.gallery[currentImageIndex]}
                alt={productData.name}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="w-full h-80 md:h-96 object-cover"
              />
            </AnimatePresence>
            
            {/* أزرار التنقل في الصور */}
            {productData.gallery.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
                >
                  <FaChevronLeft size={20} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
                >
                  <FaChevronRight size={20} />
                </button>
              </>
            )}
            
            {/* مؤشرات الصور */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {productData.gallery.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex ? 'w-8 bg-white' : 'w-2 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* صور مصغرة */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {productData.gallery.map((img, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-300 ${
                  index === currentImageIndex ? 'border-primary-gold' : 'border-transparent'
                }`}
              >
                <img src={img} alt={`صورة ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* ===== معلومات المنتج ===== */}
        <div className="space-y-6">
          {/* اسم المطبخ */}
          <div className="flex items-center gap-2 text-primary-dark/60">
            <FaUtensils className="text-primary-green" />
            <span>{kitchenData.name}</span>
          </div>

          {/* اسم المنتج */}
          <h1 className="text-3xl md:text-4xl font-bold text-primary-dark">
            {productData.name}
          </h1>

          {/* التقييم */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <FaStar className="text-yellow-400" />
              <span className="font-bold text-primary-dark">4.8</span>
              <span className="text-primary-dark/40">(120 تقييم)</span>
            </div>
            <span className="text-primary-dark/40">|</span>
            <div className="flex items-center gap-1 text-primary-dark/60">
              <FaClock />
              <span>{productData.prepTime}</span>
            </div>
          </div>

          {/* السعر */}
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-primary-terracotta">
              {calculateTotal()} ج
            </span>
            {selectedSize && (
              <span className="text-sm text-primary-dark/40 line-through">
                {productData.price * quantity} ج
              </span>
            )}
          </div>

          {/* الوصف */}
          <p className="text-primary-dark/70 leading-relaxed">
            {productData.description}
          </p>

          {/* المقاسات */}
          <div className="space-y-2">
            <h4 className="font-bold text-primary-dark">اختر المقاس:</h4>
            <div className="flex flex-wrap gap-2">
              {productData.sizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => handleSizeSelect(size)}
                  className={`px-4 py-2 rounded-xl border-2 transition-all duration-300 ${
                    selectedSize?.id === size.id
                      ? 'border-primary-gold bg-primary-gold/10 text-primary-dark'
                      : 'border-primary-dark/20 hover:border-primary-gold/50'
                  }`}
                >
                  <div className="text-sm font-bold">{size.name}</div>
                  <div className="text-xs text-primary-dark/60">{size.price} ج</div>
                </button>
              ))}
            </div>
          </div>

          {/* الكمية */}
          <div className="flex items-center gap-4">
            <span className="font-bold text-primary-dark">الكمية:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={decreaseQuantity}
                className="w-8 h-8 rounded-full bg-primary-cream hover:bg-primary-gold/20 transition-colors flex items-center justify-center"
              >
                <FaMinus size={12} />
              </button>
              <span className="w-12 text-center font-bold text-primary-dark">{quantity}</span>
              <button
                onClick={increaseQuantity}
                className="w-8 h-8 rounded-full bg-primary-cream hover:bg-primary-gold/20 transition-colors flex items-center justify-center"
              >
                <FaPlus size={12} />
              </button>
            </div>
          </div>

          {/* الإضافات */}
          <div className="space-y-2">
            <h4 className="font-bold text-primary-dark">إضافات:</h4>
            <div className="flex flex-wrap gap-2">
              {productData.addons.map((addon) => (
                <button
                  key={addon.id}
                  onClick={() => handleAddonToggle(addon.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 transition-all duration-300 ${
                    selectedAddons.includes(addon.id)
                      ? 'border-primary-gold bg-primary-gold/10 text-primary-dark'
                      : 'border-primary-dark/20 hover:border-primary-gold/50'
                  }`}
                >
                  {addon.icon}
                  <span className="text-sm">{addon.name}</span>
                  <span className="text-xs text-primary-terracotta">+{addon.price} ج</span>
                </button>
              ))}
            </div>
          </div>

          {/* الشطة والملح */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-bold text-primary-dark">مستوى الشطة:</h4>
              <div className="flex flex-wrap gap-1">
                {productData.spiceLevels.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSpiceLevel(level.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center gap-1 ${
                      spiceLevel === level.id
                        ? 'bg-primary-gold text-primary-dark'
                        : 'bg-primary-cream hover:bg-primary-gold/20'
                    }`}
                  >
                    {level.icon}
                    {level.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-primary-dark">مستوى الملح:</h4>
              <div className="flex flex-wrap gap-1">
                {productData.saltLevels.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSaltLevel(level.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 ${
                      saltLevel === level.id
                        ? 'bg-primary-gold text-primary-dark'
                        : 'bg-primary-cream hover:bg-primary-gold/20'
                    }`}
                  >
                    {level.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ملاحظات خاصة */}
          <div className="space-y-2">
            <h4 className="font-bold text-primary-dark">ملاحظات خاصة:</h4>
            <textarea
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="اكتب أي ملاحظات إضافية هنا..."
              className="w-full p-3 rounded-xl border-2 border-primary-dark/20 focus:border-primary-gold outline-none transition-all duration-300 resize-none h-20 text-primary-dark"
            />
          </div>

          {/* زر الإضافة للسلة */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            disabled={isAddedToCart}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
              isAddedToCart
                ? 'bg-green-500'
                : 'bg-primary-green hover:bg-primary-terracotta shadow-lg hover:shadow-xl'
            }`}
          >
            {isAddedToCart ? (
              <>
                <FaCheck />
                تمت الإضافة
              </>
            ) : (
              <>
                <FaShoppingCart />
                أضف إلى السلة - {calculateTotal()} ج
              </>
            )}
          </motion.button>

          {/* رسالة نجاح منبثقة */}
          <AnimatePresence>
            {showCartPopup && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed bottom-4 right-4 bg-green-500 text-white p-4 rounded-xl shadow-2xl z-50 flex items-center gap-3"
              >
                <FaCheck className="text-white" />
                <span>تم إضافة المنتج إلى السلة!</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ===== المكونات ===== */}
      <FadeIn>
        <section className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-primary-dark mb-4 flex items-center gap-2">
            <FaLeaf className="text-primary-gold" />
            المكونات
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {productData.ingredients.map((ingredient, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-primary-cream/50 rounded-xl">
                <span className="text-primary-dark">{ingredient.name}</span>
                <span className="text-sm text-primary-dark/60">{ingredient.amount}</span>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* ===== تفاصيل إضافية ===== */}
      <FadeIn>
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl shadow-lg p-4 text-center">
            <FaWeightHanging className="text-2xl text-primary-gold mx-auto mb-2" />
            <p className="text-sm text-primary-dark/60">الوزن</p>
            <p className="font-bold text-primary-dark">{selectedSize?.weight || productData.weight}</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-4 text-center">
            <FaRuler className="text-2xl text-primary-gold mx-auto mb-2" />
            <p className="text-sm text-primary-dark/60">يكفي</p>
            <p className="font-bold text-primary-dark">{selectedSize?.servings || productData.servings}</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-4 text-center">
            <FaClock className="text-2xl text-primary-gold mx-auto mb-2" />
            <p className="text-sm text-primary-dark/60">مدة الطهي</p>
            <p className="font-bold text-primary-dark">{productData.cookingTime}</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-4 text-center">
            <FaFire className="text-2xl text-primary-gold mx-auto mb-2" />
            <p className="text-sm text-primary-dark/60">السعرات</p>
            <p className="font-bold text-primary-dark">{productData.calories} سعرة</p>
          </div>
        </section>
      </FadeIn>

      {/* ===== منتجات مقترحة ===== */}
      <FadeIn>
        <section>
          <h2 className="text-2xl font-bold text-primary-dark mb-6">قد يعجبك أيضاً</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                onClick={() => navigate(`/menu/${kitchenId}/product/${item}`)}
              >
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={`/images/product${item}.jpg`} 
                    alt={`منتج ${item}`} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-primary-dark">منتج {item}</h4>
                  <p className="text-primary-terracotta font-bold">{60 + item * 10} ج</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </FadeIn>
    </motion.div>
  )
}

export default Product