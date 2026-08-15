/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import {
  FaChevronLeft,
  FaUserCheck,
  FaTruck,
  FaCreditCard,
  FaStar,
  FaClock,
  FaUtensils,
} from "react-icons/fa";
import FadeIn from "../../components/animations/FadeIn";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import heroBg from "/images/Hero.png";
import categoriesBg from "/images/categories-bg.jpg";

const Home = () => {
  // بيانات المطابخ
  const restaurants = [
    {
      id: 1,
      name: "مطبخ أم أحمد",
      rating: 4.8,
      reviews: 120,
      location: "شبرا - شارع مصر",
      image:
        "/images/cheif 1.jpg",
    },
    {
      id: 2,
      name: "مطبخ ست الحبايب",
      rating: 4.9,
      reviews: 85,
      location: "شبرا - ميدان",
      image:
       "/images/cheif 2.jpg",
    },
    {
      id: 3,
      name: "مطبخ أبو علي",
      rating: 4.7,
      reviews: 200,
      location: "شبرا - السكة",
      image:
       "/images/cheif 3.jpg",
    },
  ];

  const categories = [
    { id: 1, name: "مشاوي", icon: "🔥" },
    { id: 2, name: "مأكولات بحرية", icon: "🦐" },
    { id: 3, name: "حلويات", icon: "🍰" },
    { id: 4, name: "مقبلات", icon: "🥗" },
    { id: 5, name: "معجنات", icon: "🥐" },
    { id: 6, name: "أكلات شعبية", icon: "🍲" },
  ];

  const features = [
    {
      icon: <FaUserCheck className="text-4xl text-primary-gold" />,
      title: "طهاة موثوقين",
      description: "تقييم ومراجعات حقيقية",
    },
    {
      icon: <FaTruck className="text-4xl text-primary-gold" />,
      title: "توصيل سريع",
      description: "لباب البيت",
    },
    {
      icon: <FaCreditCard className="text-4xl text-primary-gold" />,
      title: "دفع آمن",
      description: "وسهل",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-12"
    >
      {/* ===== Hero Section مع صورة خلفية ===== */}
      <section className="relative overflow-hidden rounded-3xl min-h-[500px] flex items-center">
        {/* الصورة الخلفية */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBg})`,
          }}
        >
          {/* التدرج الشفاف فوق الصورة */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-green/85 via-primary-green/70 to-primary-dark/80" />
        </div>

        {/* محتوى الهيرو */}
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-2xl">
            <FadeIn direction="right" distance={80}>
              {/* الشعار الصغير */}
              <div className="inline-flex items-center gap-2 bg-primary-gold/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-primary-gold/20">
                <span className="w-2 h-2 bg-primary-gold rounded-full animate-pulse" />
                <span className="text-primary-dark font-medium text-sm">
                  سفرة دافية من قلوب أهالينا
                </span>
              </div>

              {/* العنوان الرئيسي */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-dark leading-tight mb-4">
                <span className="text-primary-gold block mb-2 md:mb-3">
                  أكل بيتي
                </span>
                <span className="text-primary-dark block">
                  بطعم البيت والحنية
                </span>
              </h1>

              {/* الوصف */}
              <p className="text-lg md:text-xl text-primary-dark/80 mb-8 max-w-xs md:max-w-lg leading-relaxed font-semibold">
                أشهى الأكلات المنزلية من أفضل الطهاة الموثوقين في مكان واحد
              </p>

              {/* الأزرار */}
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-gold hover:bg-primary-gold/90 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                  اطلب الآن
                  <FaChevronLeft className="text-sm" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-green hover:bg-primary-terracotta text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  اعرف أكثر
                </motion.button>
              </div>

              {/* إحصائيات سريعة */}
              <div className="flex gap-8 mt-8">
                <div>
                  <p className="text-2xl font-bold text-primary-gold">+50</p>
                  <p className="text-primary-dark/60 text-sm font-semibold">
                    مطبخ منزلي
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary-gold">+200</p>
                  <p className="text-primary-dark/60 text-sm font-semibold">
                    طاهي موثوق
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary-gold">+1000</p>
                  <p className="text-primary-dark/60 text-sm font-semibold">
                    عميل سعيد
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== ميزات سريعة تحت الهيرو ===== */}
      <FadeIn delay={0.2}>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-8 relative z-20 px-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-xl p-6 text-center border-2 border-primary-gold/20 hover:border-primary-gold transition-all"
            >
              <div className="flex justify-center mb-3">
                <div className="bg-primary-cream p-3 rounded-full">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary-dark">
                {feature.title}
              </h3>
              <p className="text-primary-dark/70 mt-1">{feature.description}</p>
            </motion.div>
          ))}
        </section>
      </FadeIn>

      {/* ===== قسم المطابخ والأكلات المميز ===== */}
      <FadeIn delay={0.4}>
        <section className="space-y-12">
          {/* العنوان الرئيسي */}
          <div className="text-center">
            <h2 className="text-4xl font-bold text-primary-dark mb-2">
              اكتشف أشهى الأكلات التصنيفات
            </h2>
            <p className="text-primary-dark/60">
              تصفح أفضل التصنيفات والأكلات والمطابخ في مكان واحد
            </p>
          </div>

          {/* ===== الجزء الأول: تصفح التصنيفات (يمين) ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* عنوان التصنيفات مع خلفية */}
            <div className="lg:col-span-1">
              <div
                className="relative rounded-2xl p-6 h-full flex flex-col justify-center overflow-hidden min-h-[200px]"
                style={{
                  backgroundImage: `url(${categoriesBg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* التدرج الداكن فوق الصورة عشان النص يبان */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 via-primary-dark/60 to-primary-green/40" />

                {/* تأثير ضبابي خفيف */}
                <div className="absolute inset-0 bg-primary-gold/10 backdrop-blur-[2px]" />

                {/* المحتوى */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    تصفح التصنيفات
                  </h3>
                  <p className="text-white/80 text-sm mb-4">
                    اكتشف أشهى التصنيفات
                  </p>
                  <button className="inline-flex items-center gap-2 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-6 py-2 rounded-xl transition-all duration-300 text-sm hover:scale-105">
                    عرض المزيد
                    <span className="text-sm">←</span>
                  </button>
                </div>
              </div>
            </div>

            {/* كروت التصنيفات */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {[
                  {
                    id: 1,
                    name: "مشاوي",
                    icon: "🥩",
                    image: "/images/Mashawi.jpg",
                  },
                  {
                    id: 2,
                    name: "مأكولات بحرية",
                    icon: "🦐",
                    image: "/images/Seafood.jpg",
                  },
                  {
                    id: 3,
                    name: "حلويات",
                    icon: "🍰",
                    image: "/images/Desserts.jpg",
                  },
                  {
                    id: 4,
                    name: "مقبلات",
                    icon: "🥗",
                    image: "/images/Appetizers.jpg",
                  },
                ].map((cat) => (
                  <motion.div
                    key={cat.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary-gold transition-all"
                  >
                    <div className="relative h-32 overflow-hidden">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3 text-center">
                      <p className="text-sm font-bold text-primary-dark">
                        {cat.name}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== الجزء الثاني: أشهى الأكلات (شمال) ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* عنوان الأكلات مع خلفية */}
            <div className="lg:col-span-1 lg:order-2">
              <div
                className="relative rounded-2xl p-8 h-full flex flex-col justify-center items-center text-center overflow-hidden min-h-[180px]"
                style={{
                  backgroundImage: `url(${categoriesBg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* التدرج الداكن فوق الصورة */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 via-primary-dark/60 to-primary-terracotta/40" />

                {/* تأثير ضبابي خفيف */}
                <div className="absolute inset-0 bg-primary-gold/10 backdrop-blur-[2px]" />

                {/* زخرفة خلفية */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-gold/20 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary-terracotta/20 rounded-full blur-2xl" />

                {/* المحتوى */}
                <div className="relative z-10">
                  {/* أيقونة أو رمز */}
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary-gold/20 rounded-full flex items-center justify-center border-2 border-primary-gold/30">
                    <span className="text-3xl">🍽️</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">
                    أشهى الأكلات
                  </h3>
                  <p className="text-white/80 text-sm mb-6 max-w-xs mx-auto">
                    أشهر الأكلات من أفضل المطابخ
                  </p>
                  <button className="inline-flex items-center gap-2 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold px-6 py-2.5 rounded-xl transition-all duration-300 text-sm hover:scale-105 shadow-lg hover:shadow-xl">
                    عرض المزيد
                    <span className="text-sm">←</span>
                  </button>
                </div>
              </div>
            </div>

            {/* كروت الأكلات */}
            <div className="lg:col-span-3 lg:order-1">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {[
                  {
                    id: 1,
                    name: "شاورما",
                    kitchen: "مطبخ أم أحمد",
                    image: "/images/shawerma.jpg",
                  },
                  {
                    id: 2,
                    name: "كفتة مشوية",
                    kitchen: "مطبخ أبو علي",
                    image: "/images/kofta.jpg",
                  },
                  {
                    id: 3,
                    name: "محشى ورق عنب",
                    kitchen: "مطبخ ست الحبايب",
                    image: "/images/wr2.jpg",
                  },
                  {
                    id: 4,
                    name: "سمك مشوي",
                    kitchen: "مطبخ البحار",
                    image: "/images/fish.jpg",
                  },
                  {
                    id: 5,
                    name: "كنافة",
                    kitchen: "مطبخ الحلويات",
                    image: "/images/konafa.jpg",
                  },
                  {
                    id: 6,
                    name: "شيش طاووق",
                    kitchen: "مطبخ أبو علي",
                    image: "/images/shish.jpg",
                  },
                ].map((meal) => (
                  <motion.div
                    key={meal.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary-gold transition-all"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={meal.image}
                        alt={meal.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-base font-bold text-primary-dark">
                        {meal.name}
                      </p>
                      <p className="text-sm text-primary-green">
                        {meal.kitchen}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ===== أشهر المطابخ ===== */}
      <FadeIn delay={0.6}>
        <section className="relative overflow-hidden rounded-3xl bg-primary-green p-8 md:p-12">
          {/* زخارف خلفية */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-terracotta/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-gold/5 rounded-full blur-3xl" />

          {/* النمط الشبكي */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
          repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.05) 40px, rgba(255,255,255,0.05) 41px),
          repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(255,255,255,0.05) 40px, rgba(255,255,255,0.05) 41px)
        `,
            }}
          />

          <div className="relative z-10">
            {/* عنوان السكشن في النص */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20 mb-4">
                <span className="w-2 h-2 bg-primary-gold rounded-full animate-pulse" />
                <span className="text-primary-cream/80 text-sm font-medium">
                  أشهر المطابخ
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">
                اكتشف <span className="text-primary-gold">أشهر</span> المطابخ
              </h2>
              <p className="text-primary-cream/70 text-base md:text-lg max-w-2xl mx-auto">
                أشهى الأكلات من أفضل المطابخ المنزلية في مكان واحد
              </p>
            </div>

            {/* كروت المطابخ */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {restaurants.map((rest, index) => (
    <FadeIn key={rest.id} delay={index * 0.1} direction="up">
      <motion.div
        whileHover={{ scale: 1.03, y: -8 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-primary-gold/50 transition-all duration-300 shadow-xl hover:shadow-2xl group"
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={rest.image}
            alt={rest.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* شارة التقييم */}
          <div className="absolute top-3 right-3 bg-primary-gold/90 backdrop-blur-sm text-primary-dark font-bold px-3 py-1 rounded-full text-sm flex items-center gap-1 shadow-lg">
            <FaStar className="text-yellow-400" />
            {rest.rating}
          </div>
          {/* شارة مميز */}
          <div className="absolute bottom-3 left-3 bg-primary-green/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
            مميز
          </div>
        </div>
        
        <div className="p-5 text-center">
          {/* اسم المطبخ */}
          <h3 className="text-xl font-bold text-white mb-1 drop-shadow-lg">
            {rest.name}
          </h3>
          
          {/* خط فاصل زخرفي */}
          <div className="flex items-center justify-center gap-2 my-2">
            <div className="w-8 h-0.5 bg-primary-gold/60" />
            <span className="text-primary-gold text-xs">✦</span>
            <div className="w-8 h-0.5 bg-primary-gold/60" />
          </div>
          
          {/* التقييمات */}
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="text-primary-cream/80 text-sm font-semibold">
              {rest.reviews} تقييم
            </span>
          </div>
          
          {/* الموقع */}
          <p className="text-primary-cream/80 mt-2 flex items-center justify-center gap-1 text-sm font-medium">
            <span className="text-primary-gold">📍</span> {rest.location}
          </p>
          
          {/* زر عرض المنيو */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full mt-4 bg-primary-gold hover:bg-primary-gold/90 text-primary-dark font-bold py-2.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <span>عرض المنيو</span>
            <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">←</span>
          </motion.button>
        </div>
      </motion.div>
    </FadeIn>
  ))}
</div>

            {/* زر عرض المزيد */}
            <div className="text-center mt-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 border border-white/20 hover:border-primary-gold/50 shadow-lg hover:shadow-xl"
              >
                عرض المزيد من المطابخ
                <span className="text-primary-gold">←</span>
              </motion.button>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ===== المميزات ===== */}
      <FadeIn delay={0.8}>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-primary-green p-8 rounded-3xl text-white">
          <div className="text-center">
            <FaTruck className="text-4xl text-primary-gold mx-auto mb-3" />
            <h3 className="text-xl font-bold">توصيل سريع</h3>
            <p className="opacity-80 mt-2">نوصل طلبك في أسرع وقت</p>
          </div>
          <div className="text-center">
            <FaStar className="text-4xl text-primary-gold mx-auto mb-3" />
            <h3 className="text-xl font-bold">جودة عالية</h3>
            <p className="opacity-80 mt-2">أكلات منزلية بأعلى جودة</p>
          </div>
          <div className="text-center">
            <FaClock className="text-4xl text-primary-gold mx-auto mb-3" />
            <h3 className="text-xl font-bold">طلبات فورية</h3>
            <p className="opacity-80 mt-2">استلم طلبك في دقائق</p>
          </div>
        </section>
      </FadeIn>
    </motion.div>
  );
};

export default Home;
