// src/data/kitchensData.js
export const allKitchens = [
  { 
    id: 1, 
    name: 'مطبخ أم أحمد', 
    category: 'مشاوي', 
    rating: 4.8, 
    reviewsCount: 120, 
    location: 'شبرا - شارع مصر',
    image: '/images/cheif 1.jpg',
    description: 'أشهى المشاوي والكباب على الفحم. مطبخنا يقدم أشهى المأكولات المنزلية بلمسة أم أحمد الخاصة. نقدم لك أكلات شعبية ومشاوي على الفحم بأعلى جودة. مطبخنا يعتمد على أفضل المكونات الطازجة والوصفات التقليدية التي توارثناها عبر الأجيال.',
    delivery: true,
    isOpen: true,
    featured: true,
    offer: 'خصم 15% على أول طلب',
    phone: '01012345678',
    logo: '/images/logo-kitchen1.png',
    coverImage: '/images/kitchen-cover1.jpg',
    video: '/images/kitchen-video.mp4',
    stats: { items: '+50', customers: '+1000', deliveryTime: '30' },
    social: { facebook: '#', instagram: '#', whatsapp: '#' },
    chefs: [
      { name: 'الشيف أحمد', specialty: 'مشاوي وكباب', image: '/images/chef1.jpg', experience: '15 سنة' },
      { name: 'الشيف محمد', specialty: 'مأكولات بحرية', image: '/images/chef2.jpg', experience: '10 سنوات' },
      { name: 'الشيف خالد', specialty: 'حلويات شرقية', image: '/images/chef3.jpg', experience: '8 سنوات' }
    ],
    gallery: [
      '/images/gallery1.jpg',
      '/images/gallery2.jpg',
      '/images/gallery3.jpg',
      '/images/gallery4.jpg',
      '/images/gallery5.jpg'
    ],
    categories: ['الكل', 'مشاوي', 'مأكولات بحرية', 'حلويات', 'مقبلات', 'مشروبات'],
    menuItems: [
      { id: 1, name: 'شاورما', category: 'مشاوي', price: 60, description: 'شاورما لحم مع الخضار والصوص الخاص', image: '/images/shawerma.jpg', isBestSeller: true, rating: 4.9, prepTime: '15 دقيقة', calories: 450 },
      { id: 2, name: 'كفتة مشوية', category: 'مشاوي', price: 80, description: 'كفتة لحم مشوية على الفحم مع البصل والطماطم', image: '/images/kofta.jpg', isBestSeller: true, rating: 4.8, prepTime: '20 دقيقة', calories: 550 },
      { id: 3, name: 'سمك فيليه', category: 'مأكولات بحرية', price: 120, description: 'سمك فيليه مشوي مع الخضار والليمون', image: '/images/fish.jpg', isBestSeller: false, rating: 4.7, prepTime: '25 دقيقة', calories: 380 },
      { id: 4, name: 'كنافة', category: 'حلويات', price: 40, description: 'كنافة ناعمة بالجبنة والقطر', image: '/images/konafa.jpg', isBestSeller: true, rating: 4.9, prepTime: '10 دقائق', calories: 320 },
      { id: 5, name: 'محشى ورق عنب', category: 'مقبلات', price: 50, description: 'ورق عنب محشى بالأرز واللحم', image: '/images/wr2.jpg', isBestSeller: false, rating: 4.6, prepTime: '30 دقيقة', calories: 280 },
      { id: 6, name: 'شيش طاووق', category: 'مشاوي', price: 70, description: 'شيش طاووق مشوي مع الخضار المشوية', image: '/images/shish.jpg', isBestSeller: false, rating: 4.7, prepTime: '20 دقيقة', calories: 420 },
      { id: 7, name: 'لحم بالعظم', category: 'مشاوي', price: 150, description: 'لحم بالعظم مشوي على الفحم مع الأرز', image: '/images/meat.jpg', isBestSeller: true, rating: 4.9, prepTime: '40 دقيقة', calories: 650 }
    ],
    reviews: [
      { id: 1, name: 'أحمد محمد', rating: 5, comment: 'أكل لذيذ جداً وأنصح به الجميع. الخدمة ممتازة والتوصيل سريع.', date: '15 أغسطس 2024' },
      { id: 2, name: 'سارة علي', rating: 4, comment: 'الكنافة تحفة والكمية مناسبة جداً. بس التأخير كان شوية.', date: '12 أغسطس 2024' },
      { id: 3, name: 'محمد خالد', rating: 5, comment: 'أفضل مطبخ في شبرا بلا منافسة. اللحم بالعظم لا يقاوم.', date: '10 أغسطس 2024' }
    ]
  },
  { 
    id: 2, 
    name: 'مطبخ ست الحبايب', 
    category: 'أكلات شعبية', 
    rating: 4.9, 
    reviewsCount: 85, 
    location: 'شبرا - ميدان',
    image: '/images/cheif 2.jpg',
    description: 'أكل بيتي بلمسة خاصة من ست الحبايب. نقدم أشهى الأكلات الشعبية والمنزلية بطعم الأمهات. وصفاتنا متوارثة ونستخدم أفضل المكونات الطازجة.',
    delivery: true,
    isOpen: true,
    featured: true,
    offer: 'هدية مجانية مع كل طلب',
    phone: '01098765432',
    logo: '/images/logo-kitchen2.png',
    coverImage: '/images/kitchen-cover2.jpg',
    video: '/images/kitchen-video.mp4',
    stats: { items: '+40', customers: '+800', deliveryTime: '25' },
    social: { facebook: '#', instagram: '#', whatsapp: '#' },
    chefs: [
      { name: 'الشيف سارة', specialty: 'أكلات شعبية', image: '/images/chef4.jpg', experience: '12 سنة' },
      { name: 'الشيف ليلى', specialty: 'حلويات', image: '/images/chef5.jpg', experience: '7 سنوات' }
    ],
    gallery: [
      '/images/gallery6.jpg',
      '/images/gallery7.jpg',
      '/images/gallery8.jpg'
    ],
    categories: ['الكل', 'أكلات شعبية', 'مقبلات', 'حلويات', 'مشروبات'],
    menuItems: [
      { id: 1, name: 'محشى ورق عنب', category: 'أكلات شعبية', price: 50, description: 'ورق عنب محشى بالأرز واللحم المفروم', image: '/images/wr2.jpg', isBestSeller: true, rating: 4.9, prepTime: '30 دقيقة', calories: 280 },
      { id: 2, name: 'بامية', category: 'أكلات شعبية', price: 55, description: 'بامية باللحم والأرز', image: '/images/bamia.jpg', isBestSeller: true, rating: 4.8, prepTime: '35 دقيقة', calories: 350 },
      { id: 3, name: 'مسبحة', category: 'مقبلات', price: 30, description: 'مسبحة بالحمص والطحينة', image: '/images/masabaha.jpg', isBestSeller: false, rating: 4.6, prepTime: '5 دقائق', calories: 200 },
      { id: 4, name: 'كنافة', category: 'حلويات', price: 40, description: 'كنافة ناعمة بالجبنة والقطر', image: '/images/kanafeh.jpg', isBestSeller: true, rating: 4.9, prepTime: '10 دقائق', calories: 320 }
    ],
    reviews: [
      { id: 1, name: 'نورا حسن', rating: 5, comment: 'أكل بيتي بجد. الورق عنب تحفة.', date: '14 أغسطس 2024' },
      { id: 2, name: 'خالد سعيد', rating: 4, comment: 'الكنافة لذيذة جداً. بس نتمنى التغليف يكون أفضل.', date: '11 أغسطس 2024' }
    ]
  },
  { 
    id: 3, 
    name: 'مطبخ أبو علي', 
    category: 'مشاوي', 
    rating: 4.7, 
    reviewsCount: 200, 
    location: 'شبرا - السكة',
    image: '/images/cheif 3.jpg',
    description: 'أشهى المشاوي والكباب على الفحم بأسلوب أبو علي الخاص. نقدم أشهى المأكولات الشرقية بلمسة عصرية مع الحفاظ على الطعم الأصيل.',
    delivery: true,
    isOpen: false,
    featured: false,
    offer: null,
    phone: '01055554444',
    logo: '/images/logo-kitchen3.png',
    coverImage: '/images/kitchen-cover3.jpg',
    video: '/images/kitchen-video.mp4',
    stats: { items: '+45', customers: '+1200', deliveryTime: '35' },
    social: { facebook: '#', instagram: '#', whatsapp: '#' },
    chefs: [
      { name: 'الشيف علي', specialty: 'مشاوي وكباب', image: '/images/chef6.jpg', experience: '20 سنة' }
    ],
    gallery: [
      '/images/gallery9.jpg',
      '/images/gallery10.jpg'
    ],
    categories: ['الكل', 'مشاوي', 'مقبلات', 'مشروبات'],
    menuItems: [
      { id: 1, name: 'شيش طاووق', category: 'مشاوي', price: 70, description: 'شيش طاووق مشوي مع الخضار المشوية', image: '/images/shish.jpg', isBestSeller: true, rating: 4.8, prepTime: '20 دقيقة', calories: 420 },
      { id: 2, name: 'لحم بالعظم', category: 'مشاوي', price: 150, description: 'لحم بالعظم مشوي على الفحم مع الأرز', image: '/images/meat.jpg', isBestSeller: true, rating: 4.9, prepTime: '40 دقيقة', calories: 650 }
    ],
    reviews: [
      { id: 1, name: 'مصطفى رضا', rating: 5, comment: 'أفضل شيش طاووق في شبرا.', date: '13 أغسطس 2024' }
    ]
  },
  { 
    id: 4, 
    name: 'مطبخ البحار', 
    category: 'مأكولات بحرية', 
    rating: 4.6, 
    reviewsCount: 150, 
    location: 'شبرا - البحر',
    image: '/images/cheif 1.jpg',
    description: 'أشهى المأكولات البحرية بلمسة احترافية. نقدم أشهى الأسماك والمأكولات البحرية الطازجة بأسعار مناسبة.',
    delivery: true,
    isOpen: true,
    featured: false,
    offer: 'خصم 10% على الأسماك',
    phone: '01033332222',
    logo: '/images/logo-kitchen4.png',
    coverImage: '/images/kitchen-cover4.jpg',
    video: '/images/kitchen-video.mp4',
    stats: { items: '+30', customers: '+600', deliveryTime: '35' },
    social: { facebook: '#', instagram: '#', whatsapp: '#' },
    chefs: [
      { name: 'الشيف سمير', specialty: 'مأكولات بحرية', image: '/images/chef7.jpg', experience: '12 سنة' }
    ],
    gallery: [
      '/images/gallery11.jpg',
      '/images/gallery12.jpg'
    ],
    categories: ['الكل', 'مأكولات بحرية', 'مقبلات', 'مشروبات'],
    menuItems: [
      { id: 1, name: 'سمك فيليه', category: 'مأكولات بحرية', price: 120, description: 'سمك فيليه مشوي مع الخضار والليمون', image: '/images/fish.jpg', isBestSeller: true, rating: 4.7, prepTime: '25 دقيقة', calories: 380 }
    ],
    reviews: [
      { id: 1, name: 'هاني فتحي', rating: 4, comment: 'السمك طازج جداً.', date: '12 أغسطس 2024' }
    ]
  },
  { 
    id: 5, 
    name: 'مطبخ الحلويات', 
    category: 'حلويات', 
    rating: 4.8, 
    reviewsCount: 95, 
    location: 'شبرا - الحلويات',
    image: '/images/cheif 2.jpg',
    description: 'أشهى الحلويات الشرقية والغربية بلمسة مميزة. نقدم أشهى الحلويات بجودة عالية وأسعار منافسة.',
    delivery: false,
    isOpen: true,
    featured: true,
    offer: 'خصم 20% على الكنافة',
    phone: '01077776666',
    logo: '/images/logo-kitchen5.png',
    coverImage: '/images/kitchen-cover5.jpg',
    video: '/images/kitchen-video.mp4',
    stats: { items: '+25', customers: '+500', deliveryTime: '20' },
    social: { facebook: '#', instagram: '#', whatsapp: '#' },
    chefs: [
      { name: 'الشيف نادية', specialty: 'حلويات شرقية', image: '/images/chef8.jpg', experience: '15 سنة' }
    ],
    gallery: [
      '/images/gallery13.jpg',
      '/images/gallery14.jpg'
    ],
    categories: ['الكل', 'حلويات', 'مشروبات'],
    menuItems: [
      { id: 1, name: 'كنافة', category: 'حلويات', price: 40, description: 'كنافة ناعمة بالجبنة والقطر', image: '/images/kanafeh.jpg', isBestSeller: true, rating: 4.9, prepTime: '10 دقائق', calories: 320 }
    ],
    reviews: [
      { id: 1, name: 'منى عبدالله', rating: 5, comment: 'أحلى كنافة في شبرا.', date: '11 أغسطس 2024' }
    ]
  },
  { 
    id: 6, 
    name: 'مطبخ المزة', 
    category: 'مقبلات', 
    rating: 4.5, 
    reviewsCount: 110, 
    location: 'شبرا - المزة',
    image: '/images/cheif 3.jpg',
    description: 'أشهى المقبلات والمزة بلمسة عصرية. نقدم أشهى المزة والمقبلات الشرقية بجودة عالية.',
    delivery: true,
    isOpen: true,
    featured: false,
    offer: null,
    phone: '01088889999',
    logo: '/images/logo-kitchen6.png',
    coverImage: '/images/kitchen-cover6.jpg',
    video: '/images/kitchen-video.mp4',
    stats: { items: '+35', customers: '+700', deliveryTime: '20' },
    social: { facebook: '#', instagram: '#', whatsapp: '#' },
    chefs: [
      { name: 'الشيف رامي', specialty: 'مقبلات', image: '/images/chef9.jpg', experience: '8 سنوات' }
    ],
    gallery: [
      '/images/gallery15.jpg',
      '/images/gallery16.jpg'
    ],
    categories: ['الكل', 'مقبلات', 'مشروبات'],
    menuItems: [
      { id: 1, name: 'مسبحة', category: 'مقبلات', price: 30, description: 'مسبحة بالحمص والطحينة', image: '/images/masabaha.jpg', isBestSeller: false, rating: 4.6, prepTime: '5 دقائق', calories: 200 }
    ],
    reviews: [
      { id: 1, name: 'ريهام سمير', rating: 4, comment: 'المسبحة لذيذة جداً.', date: '10 أغسطس 2024' }
    ]
  },
  { 
    id: 7, 
    name: 'مطبخ العيلة', 
    category: 'أكلات شعبية', 
    rating: 4.7, 
    reviewsCount: 78, 
    location: 'شبرا - العيلة',
    image: '/images/cheif 1.jpg',
    description: 'أكل بيتي بلمسة عائلية. نقدم أشهى الأكلات المنزلية بطعم العيلة والدفء.',
    delivery: true,
    isOpen: true,
    featured: false,
    offer: 'وجبة عائلية مجانية',
    phone: '01011110000',
    logo: '/images/logo-kitchen7.png',
    coverImage: '/images/kitchen-cover7.jpg',
    video: '/images/kitchen-video.mp4',
    stats: { items: '+30', customers: '+450', deliveryTime: '25' },
    social: { facebook: '#', instagram: '#', whatsapp: '#' },
    chefs: [
      { name: 'الشيف محمود', specialty: 'أكلات شعبية', image: '/images/chef10.jpg', experience: '10 سنوات' }
    ],
    gallery: [
      '/images/gallery17.jpg',
      '/images/gallery18.jpg'
    ],
    categories: ['الكل', 'أكلات شعبية', 'مقبلات', 'مشروبات'],
    menuItems: [
      { id: 1, name: 'بامية', category: 'أكلات شعبية', price: 55, description: 'بامية باللحم والأرز', image: '/images/bamia.jpg', isBestSeller: true, rating: 4.8, prepTime: '35 دقيقة', calories: 350 }
    ],
    reviews: [
      { id: 1, name: 'فاطمة إبراهيم', rating: 5, comment: 'أكل بيتي بجد.', date: '9 أغسطس 2024' }
    ]
  },
  { 
    id: 8, 
    name: 'مطبخ الشيف', 
    category: 'مشاوي', 
    rating: 4.9, 
    reviewsCount: 200, 
    location: 'شبرا - الشيف',
    image: '/images/cheif 2.jpg',
    description: 'أشهى الأكلات بلمسة احترافية من أكبر الشيفات. نقدم أشهى الأكلات بجودة عالية وأسعار تنافسية.',
    delivery: true,
    isOpen: true,
    featured: true,
    offer: 'خصم 25% على أول طلب',
    phone: '01022223333',
    logo: '/images/logo-kitchen8.png',
    coverImage: '/images/kitchen-cover8.jpg',
    video: '/images/kitchen-video.mp4',
    stats: { items: '+60', customers: '+1500', deliveryTime: '25' },
    social: { facebook: '#', instagram: '#', whatsapp: '#' },
    chefs: [
      { name: 'الشيف الكبير', specialty: 'جميع الأكلات', image: '/images/chef11.jpg', experience: '25 سنة' }
    ],
    gallery: [
      '/images/gallery19.jpg',
      '/images/gallery20.jpg'
    ],
    categories: ['الكل', 'مشاوي', 'مأكولات بحرية', 'حلويات', 'مقبلات', 'مشروبات'],
    menuItems: [
      { id: 1, name: 'شاورما', category: 'مشاوي', price: 60, description: 'شاورما لحم مع الخضار والصوص الخاص', image: '/images/shawerma.jpg', isBestSeller: true, rating: 4.9, prepTime: '15 دقيقة', calories: 450 },
      { id: 2, name: 'كفتة مشوية', category: 'مشاوي', price: 80, description: 'كفتة لحم مشوية على الفحم مع البصل والطماطم', image: '/images/kofta.jpg', isBestSeller: true, rating: 4.8, prepTime: '20 دقيقة', calories: 550 },
      { id: 3, name: 'سمك فيليه', category: 'مأكولات بحرية', price: 120, description: 'سمك فيليه مشوي مع الخضار والليمون', image: '/images/fish.jpg', isBestSeller: true, rating: 4.7, prepTime: '25 دقيقة', calories: 380 },
      { id: 4, name: 'كنافة', category: 'حلويات', price: 40, description: 'كنافة ناعمة بالجبنة والقطر', image: '/images/kanafeh.jpg', isBestSeller: true, rating: 4.9, prepTime: '10 دقائق', calories: 320 }
    ],
    reviews: [
      { id: 1, name: 'كريم نبيل', rating: 5, comment: 'أفضل مطبخ في شبرا.', date: '8 أغسطس 2024' },
      { id: 2, name: 'نهى عصام', rating: 5, comment: 'كل حاجة تحفة.', date: '7 أغسطس 2024' }
    ]
  }
]

export const categoriesData = ['الكل', 'مشاوي', 'مأكولات بحرية', 'حلويات', 'مقبلات', 'أكلات شعبية', 'معجنات']

export const arabicLettersData = ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي']

export const adsData = [
  {
    id: 1,
    title: 'خصم 20% على أول طلب',
    description: 'استخدم كود: SOFRA20 واحصل على خصم فوري',
    image: '/images/ad1.jpg',
    overlay: 'from-primary-dark/80 via-primary-green/70 to-primary-gold/40',
    icon: 'FaPercent'
  },
  {
    id: 2,
    title: 'توصيل مجاني لأول 100 عميل',
    description: 'اطلب الآن واستفيد من التوصيل المجاني',
    image: '/images/ad2.jpg',
    overlay: 'from-primary-dark/80 via-primary-terracotta/70 to-primary-gold/40',
    icon: 'FaTruck'
  },
  {
    id: 3,
    title: 'هدية مجانية مع كل طلب',
    description: 'لفترة محدودة - اطلب دلوقتي وخذ هدية',
    image: '/images/ad3.jpg',
    overlay: 'from-primary-dark/80 via-primary-gold/60 to-primary-terracotta/40',
    icon: 'FaGift'
  }
]