/* eslint-disable no-unused-vars */
// src/pages/About/About.jsx
import React, { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { 
  FaHeart, FaStar, FaTrophy, FaRocket, FaLeaf,
  FaUsers, FaStore, FaUtensils, FaTruck, FaShieldAlt,
  FaCheckCircle, FaArrowRight, FaPlay, FaPause,
  FaQuoteRight, FaSmile, FaHands, FaHandshake,
  FaBuilding, FaHome, FaCoffee, FaCrown, FaGem,
  FaLightbulb, FaGlobe, FaMobile, FaTablet,
  FaTimes, FaFileContract, FaReceipt, FaUndo,
  FaLock, FaCookie, FaInfoCircle,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock,
  FaWhatsapp, FaFacebook, FaTwitter, FaInstagram
} from 'react-icons/fa'
import FadeIn from '../../components/animations/FadeIn'
import { Link } from 'react-router-dom'

const About = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [activePolicy, setActivePolicy] = useState(null)
  const videoRef = useRef(null)

  // ===== بيانات الفريق =====
  const team = [
    { name: 'أحمد محمد', role: 'المؤسس والرئيس التنفيذي', image: '/images/team1.jpg', bio: 'خبرة 15 سنة في مجال التكنولوجيا والريادة' },
    { name: 'سارة علي', role: 'مديرة العمليات', image: '/images/team2.jpg', bio: 'خبرة 10 سنوات في إدارة المشاريع' },
    { name: 'محمد خالد', role: 'رئيس قسم التكنولوجيا', image: '/images/team3.jpg', bio: 'خبرة 12 سنة في تطوير التطبيقات' },
    { name: 'نورا حسن', role: 'مديرة التسويق', image: '/images/team4.jpg', bio: 'خبرة 8 سنوات في التسويق الرقمي' },
  ]

  // ===== بيانات الإحصائيات =====
  const stats = [
    { icon: FaStore, value: '50+', label: 'مطبخ منزلي', color: 'from-green-500 to-green-600' },
    { icon: FaUsers, value: '1000+', label: 'عميل سعيد', color: 'from-blue-500 to-blue-600' },
    { icon: FaUtensils, value: '200+', label: 'وجبة متنوعة', color: 'from-orange-500 to-orange-600' },
    { icon: FaTruck, value: '500+', label: 'توصيل ناجح', color: 'from-purple-500 to-purple-600' },
  ]

  // ===== مميزات الموقع =====
  const features = [
    { icon: FaHome, title: 'مطابخ منزلية', description: 'نوفر لك أشهى الأكلات من مطابخ منزلية موثوقة' },
    { icon: FaHands, title: 'طهاة محترفون', description: 'طهاة مدربون على أعلى مستوى من الجودة' },
    { icon: FaShieldAlt, title: 'ضمان الجودة', description: 'نضمن لك جودة الطعام والخدمة' },
    { icon: FaTruck, title: 'توصيل سريع', description: 'وصل طلبك في أسرع وقت ممكن' },
    { icon: FaHeart, title: 'صنع بحب', description: 'أكلات محضرة بحب واهتمام' },
    { icon: FaStar, title: 'رضا العملاء', description: 'نضع رضا العملاء في مقدمة أولوياتنا' },
  ]

  // ===== مشاريع الـ Cloud Kitchens =====
  const cloudKitchens = [
    { name: 'مطبخ أم أحمد', description: 'بدأت كمطبخ منزلي صغير والآن أصبحت من أشهر المطابخ', image: '/images/kitchen1.jpg' },
    { name: 'مطبخ ست الحبايب', description: 'قصة نجاح بدأت من المطبخ المنزلي إلى خدمة آلاف العملاء', image: '/images/kitchen2.jpg' },
    { name: 'مطبخ أبو علي', description: 'مشروع ناجح بدأ كفكرة بسيطة والآن يخدم المنطقة بالكامل', image: '/images/kitchen3.jpg' },
  ]

  // ===== بيانات السياسات =====
  const policies = [
    {
      id: 'delivery',
      icon: FaTruck,
      title: 'سياسة التوصيل',
      color: 'from-blue-500 to-blue-600',
      content: {
        description: 'نحرص على توصيل طلبك في أسرع وقت وبأعلى جودة',
        points: [
          'وقت التوصيل المتوقع: 30-45 دقيقة',
          'توصيل مجاني للطلبات فوق 100 ج',
          'يمكنك تتبع طلبك لحظة بلحظة',
          'خدمة التوصيل متاحة من 9ص - 12م'
        ]
      }
    },
    {
      id: 'returns',
      icon: FaUndo,
      title: 'سياسة الاسترجاع',
      color: 'from-orange-500 to-orange-600',
      content: {
        description: 'نضمن لك تجربة تسوق مرضية مع سياسة استرجاع مرنة',
        points: [
          'يمكنك إلغاء الطلب خلال 10 دقائق من تقديمه',
          'استرجاع كامل المبلغ في حال مشكلة بالطلب',
          'تقييم الطلب يساعدنا على تحسين الخدمة',
          'تواصل مع الدعم الفني لأي استفسار'
        ]
      }
    },
    {
      id: 'privacy',
      icon: FaLock,
      title: 'سياسة الخصوصية',
      color: 'from-purple-500 to-purple-600',
      content: {
        description: 'نحن نحمي خصوصية بياناتك ونستخدمها بأمان',
        points: [
          'لا نشارك بياناتك مع أطراف ثالثة',
          'بياناتك محفوظة بتقنيات تشفير متقدمة',
          'يمكنك طلب حذف بياناتك في أي وقت',
          'نستخدم بياناتك فقط لتحسين تجربتك'
        ]
      }
    },
    {
      id: 'cookies',
      icon: FaCookie,
      title: 'سياسة ملفات تعريف الارتباط',
      color: 'from-yellow-500 to-yellow-600',
      content: {
        description: 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك',
        points: [
          'نستخدم ملفات تعريف الارتباط لتحليل الأداء',
          'يمكنك التحكم في إعدادات الملفات',
          'الملفات تساعدنا في تخصيص المحتوى',
          'نحترم خصوصيتك في استخدام الملفات'
        ]
      }
    },
    {
      id: 'payment',
      icon: FaShieldAlt,
      title: 'سياسة الدفع',
      color: 'from-green-500 to-green-600',
      content: {
        description: 'طرق دفع آمنة ومتنوعة تناسب احتياجاتك',
        points: [
          'دفع عند الاستلام (كاش)',
          'دفع عبر إنستاباي',
          'دفع عبر أورانج كاش',
          'جميع المعاملات مشفرة وآمنة'
        ]
      }
    },
    {
      id: 'terms',
      icon: FaFileContract,
      title: 'الشروط والأحكام',
      color: 'from-red-500 to-red-600',
      content: {
        description: 'نلتزم بتقديم أفضل خدمة وفق شروط واضحة',
        points: [
          'استخدام الموقع يعني موافقتك على الشروط',
          'نحتفظ بحق تعديل الشروط عند الحاجة',
          'جميع الطلبات تخضع للشروط المعلنة',
          'للمزيد من المعلومات تواصل مع الدعم'
        ]
      }
    }
  ]

  // ===== الفيديو =====
  const toggleVideo = () => {
    setIsVideoPlaying(!isVideoPlaying)
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
    }
  }

  // ===== فتح/إغلاق السياسة =====
  const togglePolicy = (id) => {
    setActivePolicy(activePolicy === id ? null : id)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-primary-cream"
    >
      {/* ===== هيرو الصفحة ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-green to-primary-dark py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-primary-gold rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary-terracotta rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary-gold rounded-full blur-2xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white max-w-3xl mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="w-24 h-24 bg-primary-gold/20 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <FaHeart className="text-4xl text-primary-gold" />
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              قصة <span className="text-primary-gold">ماي سفرة</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              منصة تجمع بين شغف الأكل المنزلي ودعم المشاريع الصغيرة
            </p>
          </div>
        </div>
      </section>

      {/* ===== قصة الموقع ===== */}
      <FadeIn>
        <section className="py-16 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary-dark mb-6">
                كيف بدأت <span className="text-primary-gold">ماي سفرة</span>؟
              </h2>
              <div className="space-y-4 text-primary-dark/70 leading-relaxed">
                <p>
                  بدأت <span className="font-bold text-primary-dark">ماي سفرة</span> من فكرة بسيطة: 
                  ربط عشاق الأكل المنزلي بالطهاة الموهوبين الذين يطبخون من قلوبهم.
                </p>
                <p>
                  كنا نؤمن بأن كل مطبخ منزلي يحمل قصة وحكاية، وكل أكلة تحمل ذكريات 
                  ودفء البيت. لهذا قررنا إنشاء منصة تسهل على الجميع اكتشاف هذه التجارب الفريدة.
                </p>
                <p>
                  اليوم، أصبحت <span className="font-bold text-primary-dark">ماي سفرة</span> وجهة 
                  لأكثر من <span className="font-bold text-primary-gold">1000 عميل</span> سعيد، 
                  وبيت لأكثر من <span className="font-bold text-primary-gold">50 مطبخ</span> منزلي 
                  يشاركون حبهم للطبخ مع العالم.
                </p>
              </div>
              <div className="flex items-center gap-6 mt-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-primary-gold/20 border-2 border-white flex items-center justify-center text-primary-dark font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-primary-dark/60">انضم إلى آلاف العملاء السعداء</span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary-gold/20 to-primary-terracotta/20 rounded-3xl blur-2xl" />
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=400&fit=crop" 
                  alt="قصة ماي سفرة" 
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent flex items-end p-6">
                  <p className="text-white font-bold text-lg">من المطبخ المنزلي إلى منصتك المفضلة</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ===== الإحصائيات ===== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white text-center shadow-lg`}
              >
                <stat.icon className="text-3xl mx-auto mb-2" />
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm opacity-80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== الرؤية والرسالة ===== */}
      <FadeIn>
        <section className="py-16 container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-dark">
              رؤيتنا <span className="text-primary-gold">ورسالتنا</span>
            </h2>
            <p className="text-primary-dark/60 mt-2">ما نؤمن به وما نعمل من أجله</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white rounded-3xl shadow-xl p-8 border-2 border-transparent hover:border-primary-gold transition-all"
            >
              <div className="w-16 h-16 bg-primary-gold/20 rounded-2xl flex items-center justify-center mb-4">
                <FaGlobe className="text-3xl text-primary-gold" />
              </div>
              <h3 className="text-2xl font-bold text-primary-dark mb-3">رؤيتنا</h3>
              <p className="text-primary-dark/70 leading-relaxed">
                أن نكون المنصة الأولى في الشرق الأوسط التي تجمع بين الأكل المنزلي 
                والمشاريع الصغيرة، ونخلق مجتمعاً من الطهاة والعملاء يشاركون حبهم للطعام.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white rounded-3xl shadow-xl p-8 border-2 border-transparent hover:border-primary-gold transition-all"
            >
              <div className="w-16 h-16 bg-primary-gold/20 rounded-2xl flex items-center justify-center mb-4">
                <FaHandshake className="text-3xl text-primary-gold" />
              </div>
              <h3 className="text-2xl font-bold text-primary-dark mb-3">رسالتنا</h3>
              <p className="text-primary-dark/70 leading-relaxed">
                تمكين الطهاة المنزليين من تحويل شغفهم إلى مشاريع ناجحة، وتوفير 
                تجربة طعام فريدة للعملاء تجمع بين الجودة والدفء المنزلي.
              </p>
            </motion.div>
          </div>
        </section>
      </FadeIn>

      {/* ===== دعم المشاريع الصغيرة (Cloud Kitchens) ===== */}
      <section className="py-16 bg-gradient-to-br from-primary-cream to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-dark">
              دعم <span className="text-primary-gold">مشاريع الطهاة</span>
            </h2>
            <p className="text-primary-dark/60 mt-2">نحن هنا لنساعد كل من يحلم ببدء مشروعه الخاص</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cloudKitchens.map((kitchen, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={kitchen.image} 
                    alt={kitchen.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="font-bold text-lg">{kitchen.name}</h4>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-primary-dark/70 text-sm leading-relaxed">
                    {kitchen.description}
                  </p>
                  <button className="mt-4 text-primary-gold hover:text-primary-gold/70 font-bold flex items-center gap-2 text-sm">
                    تعرف على القصة <FaArrowRight />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== المميزات ===== */}
      <FadeIn>
        <section className="py-16 container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-dark">
              لماذا <span className="text-primary-gold">ماي سفرة</span>؟
            </h2>
            <p className="text-primary-dark/60 mt-2">مميزات تجعلنا الخيار الأفضل لك</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white rounded-2xl shadow-lg p-6 border-2 border-transparent hover:border-primary-gold transition-all group"
              >
                <div className="w-14 h-14 bg-primary-gold/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary-gold/20 transition-all">
                  <feature.icon className="text-2xl text-primary-gold" />
                </div>
                <h3 className="text-xl font-bold text-primary-dark mb-2">{feature.title}</h3>
                <p className="text-primary-dark/60 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* ===== السياسات ===== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-dark">
              سياسات <span className="text-primary-gold">ماي سفرة</span>
            </h2>
            <p className="text-primary-dark/60 mt-2">تعرف على سياساتنا التي نضمن بها رضاك</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {policies.map((policy) => (
              <motion.div
                key={policy.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-primary-cream/50 rounded-2xl border border-primary-gold/10 hover:border-primary-gold transition-all cursor-pointer"
                onClick={() => togglePolicy(policy.id)}
              >
                <div className="p-4 flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${policy.color} flex items-center justify-center text-white`}>
                    <policy.icon size={18} />
                  </div>
                  <h4 className="font-bold text-primary-dark flex-1">{policy.title}</h4>
                  <FaArrowRight className="text-primary-dark/30 text-sm" />
                </div>

                <AnimatePresence>
                  {activePolicy === policy.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-2 border-t border-primary-gold/10">
                        <p className="text-sm text-primary-dark/70 mb-3">
                          {policy.content.description}
                        </p>
                        <ul className="space-y-2">
                          {policy.content.points.map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-primary-dark/60">
                              <FaCheckCircle className="text-primary-gold text-xs mt-1 flex-shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== الفيديو ===== */}
      <section className="py-16 bg-primary-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-primary-dark">
              شاهد <span className="text-primary-gold">قصتنا</span> في فيديو
            </h2>
          </div>
          <div className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl">
            <div className="relative aspect-video bg-primary-dark">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=450&fit=crop" 
                alt="فيديو ماي سفرة" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <button
                  onClick={toggleVideo}
                  className="w-20 h-20 bg-primary-gold rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
                >
                  {isVideoPlaying ? <FaPause className="text-3xl text-primary-dark" /> : <FaPlay className="text-3xl text-primary-dark mr-1" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== شهادات العملاء ===== */}
      <FadeIn>
        <section className="py-16 container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-dark">
              ماذا يقول <span className="text-primary-gold">عملاؤنا</span>
            </h2>
            <p className="text-primary-dark/60 mt-2">آراء حقيقية من قلوب عملائنا</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'أحمد محمد', comment: 'ماي سفرة غيرت حياتي! الآن أستطيع طلب الأكل المنزلي بكل ثقة وجودة عالية.', rating: 5, kitchen: 'مطبخ أم أحمد' },
              { name: 'سارة علي', comment: 'أفضل منصة للأكل المنزلي. كل وجبة تحسها من مطبخ أمي ❤️', rating: 5, kitchen: 'مطبخ ست الحبايب' },
              { name: 'محمد خالد', comment: 'دعم المشاريع الصغيرة فكرة رائعة. أنا سعيد بأني جزء من هذه المنصة.', rating: 5, kitchen: 'مطبخ الشيف' },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-3xl shadow-xl p-6 border-2 border-transparent hover:border-primary-gold transition-all"
              >
                <FaQuoteRight className="text-3xl text-primary-gold/30 mb-4" />
                <p className="text-primary-dark/70 leading-relaxed mb-4">"{testimonial.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-gold/20 flex items-center justify-center text-primary-dark font-bold text-lg">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-primary-dark">{testimonial.name}</p>
                    <p className="text-xs text-primary-dark/40">{testimonial.kitchen}</p>
                    <div className="flex items-center gap-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={12} />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* ===== CTA ===== */}
      <section className="bg-gradient-to-br from-primary-gold to-primary-terracotta py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            انضم إلى عائلة <span className="text-primary-dark">ماي سفرة</span>
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            سواء كنت طاهياً منزلياً تبحث عن فرصة، أو عميلاً يبحث عن أكل بيتي لذيذ، 
            نحن هنا من أجلك.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
  <Link to="/join">
    <motion.button
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className="bg-gradient-to-r from-primary-gold to-primary-terracotta hover:from-primary-terracotta hover:to-primary-gold text-primary-dark font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-3 text-lg group"
    >
      <FaRocket className="group-hover:rotate-12 transition-transform" />
      <span>سجل مطبخك الآن</span>
      <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
    </motion.button>
  </Link>
  
  <Link to="/kitchens">
    <motion.button
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white hover:bg-primary-cream text-primary-dark font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-primary-gold/30 hover:border-primary-gold flex items-center gap-3 text-lg group"
    >
      <FaUtensils className="text-primary-gold group-hover:rotate-12 transition-transform" />
      <span>اكتشف المطابخ</span>
      <FaArrowRight className="text-primary-gold group-hover:translate-x-1 transition-transform" />
    </motion.button>
  </Link>
</div>
        </div>
      </section>
    </motion.div>
  )
}

export default About