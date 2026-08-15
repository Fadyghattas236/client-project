import { FiHome, FiGrid, FiTag, FiMail,FiInfo  } from 'react-icons/fi'
import { FaUtensils } from 'react-icons/fa'


export const NavLinks = [
  { name: 'الرئيسية', path: '/', icon: FiHome },
  { name: 'المطابخ', path: '/Kitchens', icon: FiGrid },  // ← الرابط الجديد
  { name: 'الوجبات', path: '/meals', icon: FaUtensils  },  // ← بدل الطهاة
  { name: 'العروض', path: '/offers', icon: FiTag },
    { name: 'عن الموقع', path: '/about', icon: FiInfo },  // ← جديد

  { name: 'تواصل معنا', path: '/contact', icon: FiMail },
]