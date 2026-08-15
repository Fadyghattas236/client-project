/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
// src/api/firestore.js
import { db } from './firebase';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

// ===== Collections =====
const KITCHENS_COLLECTION = 'kitchens';
const MEALS_COLLECTION = 'meals';
const ORDERS_COLLECTION = 'orders';
const USERS_COLLECTION = 'users';
const REVIEWS_COLLECTION = 'reviews';
const OFFERS_COLLECTION = 'offers';
const FAVORITES_COLLECTION = 'favorites';
const COUPONS_COLLECTION = 'coupons';
const LOYALTY_COLLECTION = 'loyalty';
const NOTIFICATIONS_COLLECTION = 'notifications';

// =============================================
// ===== المطابخ =====
// =============================================

export const addKitchen = async (kitchenData) => {
  try {
    const docRef = await addDoc(collection(db, KITCHENS_COLLECTION), {
      ...kitchenData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding kitchen:', error);
    return { success: false, error: error.message };
  }
};

export const getKitchens = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, KITCHENS_COLLECTION));
    const kitchens = [];
    querySnapshot.forEach((doc) => {
      kitchens.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: kitchens };
  } catch (error) {
    console.error('Error getting kitchens:', error);
    return { success: false, error: error.message };
  }
};

export const getKitchenById = async (id) => {
  try {
    const docRef = doc(db, KITCHENS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    } else {
      return { success: false, error: 'Kitchen not found' };
    }
  } catch (error) {
    console.error('Error getting kitchen:', error);
    return { success: false, error: error.message };
  }
};

export const updateKitchen = async (id, data) => {
  try {
    const docRef = doc(db, KITCHENS_COLLECTION, id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating kitchen:', error);
    return { success: false, error: error.message };
  }
};

export const deleteKitchen = async (id) => {
  try {
    await deleteDoc(doc(db, KITCHENS_COLLECTION, id));
    return { success: true };
  } catch (error) {
    console.error('Error deleting kitchen:', error);
    return { success: false, error: error.message };
  }
};

// =============================================
// ===== الوجبات =====
// =============================================

export const addMeal = async (mealData) => {
  try {
    const docRef = await addDoc(collection(db, MEALS_COLLECTION), {
      ...mealData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding meal:', error);
    return { success: false, error: error.message };
  }
};

export const getMeals = async (kitchenId = null) => {
  try {
    let q = collection(db, MEALS_COLLECTION);
    if (kitchenId) {
      q = query(q, where('kitchenId', '==', kitchenId));
    }
    const querySnapshot = await getDocs(q);
    const meals = [];
    querySnapshot.forEach((doc) => {
      meals.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: meals };
  } catch (error) {
    console.error('Error getting meals:', error);
    return { success: false, error: error.message };
  }
};

export const updateMeal = async (id, data) => {
  try {
    const docRef = doc(db, MEALS_COLLECTION, id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating meal:', error);
    return { success: false, error: error.message };
  }
};

export const deleteMeal = async (id) => {
  try {
    await deleteDoc(doc(db, MEALS_COLLECTION, id));
    return { success: true };
  } catch (error) {
    console.error('Error deleting meal:', error);
    return { success: false, error: error.message };
  }
};

// =============================================
// ===== الطلبات =====
// =============================================

export const getOrders = async (status = null) => {
  try {
    let q = collection(db, ORDERS_COLLECTION);
    if (status) {
      q = query(q, where('status', '==', status));
    }
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: orders };
  } catch (error) {
    console.error('Error getting orders:', error);
    return { success: false, error: error.message };
  }
};

export const getOrderById = async (orderId) => {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    } else {
      return { success: false, error: 'Order not found' };
    }
  } catch (error) {
    console.error('Error getting order:', error);
    return { success: false, error: error.message };
  }
};

export const updateOrderStatus = async (id, status) => {
  try {
    const docRef = doc(db, ORDERS_COLLECTION, id);
    await updateDoc(docRef, {
      status: status,
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating order:', error);
    return { success: false, error: error.message };
  }
};

export const createOrder = async (orderData) => {
  try {
    const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
      ...orderData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating order:', error);
    return { success: false, error: error.message };
  }
};

// =============================================
// ===== المستخدمين =====
// =============================================

export const getUsers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, USERS_COLLECTION));
    const users = [];
    querySnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: users };
  } catch (error) {
    console.error('Error getting users:', error);
    return { success: false, error: error.message };
  }
};

export const getUserById = async (userId) => {
  try {
    const docRef = doc(db, USERS_COLLECTION, userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    } else {
      return { success: false, error: 'User not found' };
    }
  } catch (error) {
    console.error('Error getting user:', error);
    return { success: false, error: error.message };
  }
};

export const createUser = async (userId, userData) => {
  try {
    await setDoc(doc(db, USERS_COLLECTION, userId), {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      totalOrders: 0,
      totalSpent: 0,
      totalReviews: 0,
      totalFavorites: 0,
      loyaltyPoints: 0,
      pendingOrders: 0,
      deliveredOrders: 0,
      cancelledOrders: 0,
      averageRating: 0,
      tier: 'فضي',
      role: 'user'
    });
    return { success: true };
  } catch (error) {
    console.error('Error creating user:', error);
    return { success: false, error: error.message };
  }
};

export const updateUserProfile = async (userId, data) => {
  try {
    if (!userId) {
      return { success: false, error: 'User ID is required' };
    }

    const userRef = doc(db, USERS_COLLECTION, userId);
    const userDoc = await getDoc(userRef);

    // الحقول المسموح بتحديثها
    const allowedFields = ['name', 'email', 'phone', 'address', 'bio', 'avatar', 'role', 'tier'];
    const updateData = { updatedAt: serverTimestamp() };

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        updateData[field] = data[field];
      }
    }

    if (!userDoc.exists()) {
      await setDoc(userRef, {
        ...updateData,
        createdAt: serverTimestamp(),
        totalOrders: 0,
        totalSpent: 0,
        totalReviews: 0,
        totalFavorites: 0,
        loyaltyPoints: 0,
        pendingOrders: 0,
        deliveredOrders: 0,
        cancelledOrders: 0,
        averageRating: 0,
        role: 'user',
        tier: 'فضي'
      });
    } else {
      await updateDoc(userRef, updateData);
    }

    return { success: true };
  } catch (error) {
    console.error('Error updating user profile:', error);
    return { success: false, error: error.message };
  }
};

// =============================================
// ===== إحصائيات المستخدم =====
// =============================================

export const getUserStats = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, USERS_COLLECTION, userId));
    if (!userDoc.exists()) {
      return {
        success: true,
        data: {
          totalOrders: 0,
          totalSpent: 0,
          totalReviews: 0,
          totalFavorites: 0,
          loyaltyPoints: 0,
          pendingOrders: 0,
          deliveredOrders: 0,
          cancelledOrders: 0,
          averageRating: 0,
          mostOrderedKitchen: '',
          favoriteMeal: '',
          memberSince: '',
          tier: 'فضي'
        }
      };
    }
    const data = userDoc.data();
    return {
      success: true,
      data: {
        totalOrders: data.totalOrders || 0,
        totalSpent: data.totalSpent || 0,
        totalReviews: data.totalReviews || 0,
        totalFavorites: data.totalFavorites || 0,
        loyaltyPoints: data.loyaltyPoints || 0,
        pendingOrders: data.pendingOrders || 0,
        deliveredOrders: data.deliveredOrders || 0,
        cancelledOrders: data.cancelledOrders || 0,
        averageRating: data.averageRating || 0,
        mostOrderedKitchen: data.mostOrderedKitchen || '',
        favoriteMeal: data.favoriteMeal || '',
        memberSince: data.memberSince || '',
        tier: data.tier || 'فضي'
      }
    };
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return { success: false, error: error.message };
  }
};

export const getUserOrders = async (userId) => {
  try {
    const ordersQuery = query(
      collection(db, ORDERS_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(ordersQuery);
    const orders = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: orders };
  } catch (error) {
    console.error('Error fetching user orders:', error);
    return { success: false, error: error.message };
  }
};

export const getUserFavorites = async (userId) => {
  try {
    const favoritesQuery = query(
      collection(db, FAVORITES_COLLECTION),
      where('userId', '==', userId)
    );
    const snapshot = await getDocs(favoritesQuery);
    const favorites = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: favorites };
  } catch (error) {
    console.error('Error fetching user favorites:', error);
    return { success: false, error: error.message };
  }
};

export const toggleFavorite = async (userId, mealId) => {
  try {
    const favRef = collection(db, FAVORITES_COLLECTION);
    const q = query(favRef, where('userId', '==', userId), where('mealId', '==', mealId));
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      await deleteDoc(doc(db, FAVORITES_COLLECTION, snapshot.docs[0].id));
      return { success: true, action: 'removed' };
    } else {
      const newFav = {
        userId,
        mealId,
        createdAt: serverTimestamp(),
      };
      await addDoc(collection(db, FAVORITES_COLLECTION), newFav);
      return { success: true, action: 'added' };
    }
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return { success: false, error: error.message };
  }
};

// =============================================
// ===== التقييمات =====
// =============================================

export const getReviews = async (kitchenId = null) => {
  try {
    let q = collection(db, REVIEWS_COLLECTION);
    if (kitchenId) {
      q = query(q, where('kitchenId', '==', kitchenId));
    }
    const querySnapshot = await getDocs(q);
    const reviews = [];
    querySnapshot.forEach((doc) => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: reviews };
  } catch (error) {
    console.error('Error getting reviews:', error);
    return { success: false, error: error.message };
  }
};

export const getUserReviews = async (userId) => {
  try {
    const reviewsQuery = query(
      collection(db, REVIEWS_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(reviewsQuery);
    const reviews = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: reviews };
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    return { success: false, error: error.message };
  }
};

export const addReview = async (reviewData) => {
  try {
    const docRef = await addDoc(collection(db, REVIEWS_COLLECTION), {
      ...reviewData,
      createdAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding review:', error);
    return { success: false, error: error.message };
  }
};

// =============================================
// ===== العروض والكوبونات =====
// =============================================

export const getOffers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, OFFERS_COLLECTION));
    const offers = [];
    querySnapshot.forEach((doc) => {
      offers.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: offers };
  } catch (error) {
    console.error('Error getting offers:', error);
    return { success: false, error: error.message };
  }
};

export const addOffer = async (offerData) => {
  try {
    const docRef = await addDoc(collection(db, OFFERS_COLLECTION), {
      ...offerData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding offer:', error);
    return { success: false, error: error.message };
  }
};

export const getUserCoupons = async (userId) => {
  try {
    const couponsQuery = query(
      collection(db, COUPONS_COLLECTION),
      where('userId', '==', userId)
    );
    const snapshot = await getDocs(couponsQuery);
    const coupons = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: coupons };
  } catch (error) {
    console.error('Error fetching user coupons:', error);
    return { success: false, error: error.message };
  }
};

// =============================================
// ===== نقاط الولاء =====
// =============================================

export const getUserLoyaltyPoints = async (userId) => {
  try {
    const loyaltyQuery = query(
      collection(db, LOYALTY_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(loyaltyQuery);
    const history = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: history };
  } catch (error) {
    console.error('Error fetching loyalty points:', error);
    return { success: false, error: error.message };
  }
};

export const addLoyaltyPoints = async (userId, points, action) => {
  try {
    // جلب النقاط الحالية
    const userStats = await getUserStats(userId);
    const currentPoints = userStats.success ? userStats.data.loyaltyPoints : 0;
    const newTotal = currentPoints + points;

    // إضافة سجل جديد
    await addDoc(collection(db, LOYALTY_COLLECTION), {
      userId,
      points,
      action,
      total: newTotal,
      createdAt: serverTimestamp(),
    });

    // تحديث النقاط في المستخدم
    const userRef = doc(db, USERS_COLLECTION, userId);
    await updateDoc(userRef, {
      loyaltyPoints: newTotal,
      updatedAt: serverTimestamp(),
    });

    return { success: true, newTotal };
  } catch (error) {
    console.error('Error adding loyalty points:', error);
    return { success: false, error: error.message };
  }
};

// =============================================
// ===== الإشعارات =====
// =============================================

export const getNotifications = async (userId) => {
  try {
    const notifQuery = query(
      collection(db, NOTIFICATIONS_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(notifQuery);
    const notifications = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: notifications };
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return { success: false, error: error.message };
  }
};

export const markNotificationRead = async (userId, notifId) => {
  try {
    await updateDoc(doc(db, NOTIFICATIONS_COLLECTION, notifId), {
      read: true,
      readAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error marking notification as read:', error);
    return { success: false, error: error.message };
  }
};

export const addNotification = async (notificationData) => {
  try {
    const docRef = await addDoc(collection(db, NOTIFICATIONS_COLLECTION), {
      ...notificationData,
      read: false,
      createdAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding notification:', error);
    return { success: false, error: error.message };
  }
};