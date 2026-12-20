import { PaymentService } from '../services/paymentService';
import { STORAGE_KEYS } from '../../constants/api';
import { BusinessInfoForm } from '../types/payment';

// Everything needed to create the order and send the confirmation email once
// a Stripe PaymentIntent has succeeded. Saved to localStorage right before
// confirming payment, since wallet methods (e.g. Amazon Pay) can navigate the
// browser away from the SPA entirely before the intent settles.
export interface PendingOrderPayload {
  packageId: string;
  businessInfo: BusinessInfoForm;
  email: string;
  // Site language at checkout; the server sends the confirmation email in it.
  language?: string;
  // The "Your Language?" answer (e.g. 'zh-HK'): what the team and the emails reply in.
  replyLanguage?: string;
  isAutoCreated: boolean;
  pixel: {
    value: number;
    currency: string;
    contentName?: string;
    contentCategory?: string;
  };
}

export const savePendingOrder = (payload: PendingOrderPayload): void => {
  localStorage.setItem(STORAGE_KEYS.PENDING_ORDER, JSON.stringify(payload));
};

export const loadPendingOrder = (): PendingOrderPayload | null => {
  const raw = localStorage.getItem(STORAGE_KEYS.PENDING_ORDER);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as PendingOrderPayload;
  } catch {
    return null;
  }
};

export const clearPendingOrder = (): void => {
  localStorage.removeItem(STORAGE_KEYS.PENDING_ORDER);
};

export interface FinalizeOrderResult {
  success: boolean;
  unauthorized?: boolean;
  error?: string;
}

// Creates the order in the backend (which also sends the confirmation email)
// and fires the Meta Pixel purchase event. Shared by the in-modal (non-redirect) checkout
// path and the /payment-complete redirect-return page so both finish the same way.
export const finalizeOrder = async (
  paymentIntentId: string,
  pending: PendingOrderPayload
): Promise<FinalizeOrderResult> => {
  const orderData: any = {
    packageId: pending.packageId,
    paymentMethod: 'stripe' as const,
    paymentDetails: { paymentIntentId },
    businessInfo: pending.businessInfo,
    name: pending.email?.split('@')[0] || '',
    email: pending.email,
    language: pending.language,
    replyLanguage: pending.replyLanguage,
    // The server sends the order confirmation email itself.
    sendConfirmationEmail: true,
  };

  const response = await PaymentService.createOrder(orderData);

  if (response.statusCode === 401) {
    return { success: false, unauthorized: true };
  }

  if (!response.success) {
    return { success: false, error: response.error || 'Failed to create order' };
  }

  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Purchase', {
      value: pending.pixel?.value || 0,
      currency: pending.pixel?.currency || 'USD',
      content_name: pending.pixel?.contentName,
      content_category: pending.pixel?.contentCategory,
    });
  }

  clearPendingOrder();
  return { success: true };
};
