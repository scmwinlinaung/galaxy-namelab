// Email types
export interface SendInquiryRequest {
  fullName: string;
  email: string;
  phone?: string;
  topic?: string;
  message: string;
  // Site language, so the visitor's receipt email is sent in it.
  language?: string;
}

export interface SendEmailResponse {
  success: boolean;
  message: string;
}
