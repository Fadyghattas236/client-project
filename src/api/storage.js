// src/api/storage.js
import { storage } from './firebase';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

/**
 * رفع صورة بروفايل المستخدم
 */
export const uploadProfileImage = async (userId, file) => {
  try {
    if (!file) {
      return { success: false, error: 'No file provided' };
    }

    // تحقق من حجم الصورة (حد أقصى 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return { success: false, error: 'حجم الصورة كبير جداً. الحد الأقصى 5MB' };
    }

    // تحقق من نوع الصورة
    if (!file.type.startsWith('image/')) {
      return { success: false, error: 'من فضلك اختر صورة فقط' };
    }

    // إنشاء مسار فريد للصورة
    const fileExtension = file.name.split('.').pop();
    const fileName = `profile_${Date.now()}.${fileExtension}`;
    const storageRef = ref(storage, `profiles/${userId}/${fileName}`);
    
    // رفع الصورة
    const snapshot = await uploadBytes(storageRef, file);
    
    // جلب رابط الصورة
    const downloadURL = await getDownloadURL(snapshot.ref);
    
    return { 
      success: true, 
      url: downloadURL,
      path: snapshot.ref.fullPath
    };
  } catch (error) {
    console.error('Error uploading image to Firebase Storage:', error);
    
    let errorMessage = 'فشل رفع الصورة';
    
    if (error.code === 'storage/unauthorized') {
      errorMessage = '❌ غير مصرح لك برفع الصور. تحقق من قواعد التخزين.';
    } else if (error.code === 'storage/canceled') {
      errorMessage = '❌ تم إلغاء رفع الصورة.';
    } else if (error.code === 'storage/retry-limit-exceeded') {
      errorMessage = '❌ تجاوز عدد المحاولات. حاول مرة أخرى.';
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    return { success: false, error: errorMessage };
  }
};

/**
 * حذف صورة
 */
export const deleteProfileImage = async (imagePath) => {
  try {
    if (!imagePath) return { success: true };
    
    const storageRef = ref(storage, imagePath);
    await deleteObject(storageRef);
    return { success: true };
  } catch (error) {
    console.error('Error deleting image:', error);
    return { success: false, error: error.message };
  }
};