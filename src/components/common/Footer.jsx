/* eslint-disable no-unused-vars */
import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-primary-cream py-8 mt-auto">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-primary-gold mb-4">ماي سفرة</h3>
            <p className="text-sm opacity-80">
              منصة تقدم أشهى المطابخ المنزلية في منطقتك. اكتشف أشهر الأكلات واطلب بسهولة.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-primary-gold transition">الرئيسية</Link></li>
              <li><Link to="/about" className="hover:text-primary-gold transition">عن الموقع</Link></li>
              <li><Link to="/contact" className="hover:text-primary-gold transition">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">تابعنا</h4>
            <div className="flex gap-4">
              <FaFacebook className="text-2xl cursor-pointer hover:text-primary-gold transition" />
              <FaInstagram className="text-2xl cursor-pointer hover:text-primary-gold transition" />
              <FaTwitter className="text-2xl cursor-pointer hover:text-primary-gold transition" />
              <FaWhatsapp className="text-2xl cursor-pointer hover:text-primary-gold transition" />
            </div>
          </div>
        </div>

        <div className="border-t border-primary-green mt-8 pt-4 text-center text-sm opacity-60">
          © 2026 ماي سفرة. جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  )
}

// ✅ تأكد من export default
export default Footer