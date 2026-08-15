// src/api/cloudinary.js
import axios from 'axios';

// ✅ بيانات Cloudinary من حسابك
const CLOUDINARY_CLOUD_NAME = 'sofra';
const CLOUDINARY_UPLOAD_PRESET = 'sofra_upload'; // ← نفس الاسم الجديد

/**
 * رفع صورة إلى Cloudinary
 */
export const uploadImageToCloudinary = async (file) => {
  try {
    if (!file) {
      return { success: false, error: 'No file provided' };
    }

    // تحقق من حجم الصورة
    if (file.size > 5 * 1024 * 1024) {
      return { success: false, error: 'حجم الصورة كبير جداً. الحد الأقصى 5MB' };
    }

    // تحقق من نوع الصورة
    if (!file.type.startsWith('image/')) {
      return { success: false, error: 'من فضلك اختر صورة فقط' };
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

    console.log('📤 جاري رفع الصورة إلى Cloudinary...');
    console.log('📦 Cloud Name:', CLOUDINARY_CLOUD_NAME);
    console.log('🏷️ Upload Preset:', CLOUDINARY_UPLOAD_PRESET);

    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 30000,
      }
    );

    console.log('✅ تم رفع الصورة بنجاح:', response.data.secure_url);

    return {
      success: true,
      url: response.data.secure_url,
      publicId: response.data.public_id,
      format: response.data.format,
      width: response.data.width,
      height: response.data.height,
    };
  } catch (error) {
    console.error('❌ Cloudinary upload error:', error);

    let errorMessage = 'فشل رفع الصورة';

    if (error.response) {
      console.error('📄 Response status:', error.response.status);
      console.error('📄 Response data:', error.response.data);

      if (error.response.status === 401) {
        errorMessage = '❌ خطأ في المصادقة. تأكد من: 1) Upload Preset = "sofra_upload" 2) Signing Mode = "Unsigned"';
      } else if (error.response.status === 400) {
        errorMessage = '❌ طلب غير صحيح. تأكد من الملف.';
      } else if (error.response.status === 404) {
        errorMessage = '❌ Cloudinary غير موجود. تأكد من اسم السحابة "sofra"';
      } else if (error.response.data?.error?.message) {
        errorMessage = error.response.data.error.message;
      }
    } else if (error.request) {
      errorMessage = '❌ لا يوجد رد من الخادم. تحقق من الاتصال بالإنترنت.';
    }

    return {
      success: false,
      error: errorMessage,
    };
  }
};