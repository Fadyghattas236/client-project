// src/services/whatsappService.js
import axios from 'axios'

// ===== إرسال OTP عبر WhatsApp API =====
export const sendOTPWhatsApp = async (phoneNumber, otp) => {
  try {
    // ✅ استخدام import.meta.env بدل process.env في Vite
    const WHATSAPP_PHONE_NUMBER_ID = import.meta.env.VITE_WHATSAPP_PHONE_NUMBER_ID
    const WHATSAPP_ACCESS_TOKEN = import.meta.env.VITE_WHATSAPP_ACCESS_TOKEN
    
    // ✅ لو مش موجودة، استخدم المحاكاة
    if (!WHATSAPP_PHONE_NUMBER_ID || !WHATSAPP_ACCESS_TOKEN) {
      console.warn('⚠️ WhatsApp credentials not found. Using simulation mode.')
      return simulateWhatsAppSend(phoneNumber, otp)
    }
    
    const response = await axios.post(
      `https://graph.facebook.com/v17.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: 'whatsapp',
        to: phoneNumber,
        type: 'template',
        template: {
          name: 'otp_verification',
          language: { code: 'ar' },
          components: [
            {
              type: 'body',
              parameters: [
                { type: 'text', text: otp }
              ]
            }
          ]
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    )
    
    return { success: true, data: response.data }
  } catch (error) {
    console.error('WhatsApp API Error:', error.response?.data || error.message)
    return { success: false, error: error.response?.data?.error?.message || 'فشل إرسال الرسالة' }
  }
}

// ===== محاكاة إرسال WhatsApp (للتجربة) =====
const simulateWhatsAppSend = (phoneNumber, otp) => {
  console.log(`📱 [SIMULATION] WhatsApp OTP for ${phoneNumber}: ${otp}`)
  
  // ✅ عرض الكود في تنبيه للتجربة
  alert(`📱 كود التحقق الخاص بك هو: ${otp}\n(محاكاة واتساب - للتجربة فقط)`)
  
  return { success: true, message: 'تم الإرسال (محاكاة)' }
}

// ===== إرسال رسالة تأكيد الطلب =====
export const sendOrderConfirmationWhatsApp = async (phoneNumber, orderNumber, totalPrice) => {
  try {
    const WHATSAPP_PHONE_NUMBER_ID = import.meta.env.VITE_WHATSAPP_PHONE_NUMBER_ID
    const WHATSAPP_ACCESS_TOKEN = import.meta.env.VITE_WHATSAPP_ACCESS_TOKEN
    
    if (!WHATSAPP_PHONE_NUMBER_ID || !WHATSAPP_ACCESS_TOKEN) {
      console.warn('⚠️ WhatsApp credentials not found. Using simulation mode.')
      return simulateOrderConfirmation(phoneNumber, orderNumber, totalPrice)
    }
    
    const response = await axios.post(
      `https://graph.facebook.com/v17.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: 'whatsapp',
        to: phoneNumber,
        type: 'template',
        template: {
          name: 'order_confirmation',
          language: { code: 'ar' },
          components: [
            {
              type: 'body',
              parameters: [
                { type: 'text', text: orderNumber },
                { type: 'text', text: totalPrice.toString() }
              ]
            }
          ]
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    )
    
    return { success: true, data: response.data }
  } catch (error) {
    console.error('WhatsApp API Error:', error.response?.data || error.message)
    return { success: false, error: error.response?.data?.error?.message || 'فشل إرسال الرسالة' }
  }
}

// ===== محاكاة تأكيد الطلب =====
const simulateOrderConfirmation = (phoneNumber, orderNumber, totalPrice) => {
  console.log(`📱 [SIMULATION] Order confirmation for ${phoneNumber}: #${orderNumber} - ${totalPrice} ج`)
  return { success: true, message: 'تم الإرسال (محاكاة)' }
}