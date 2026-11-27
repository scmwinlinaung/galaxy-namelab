// Email types
export interface SendInquiryRequest {
  fullName: string;
  email: string;
  phone?: string;
  topic?: string;
  message: string;
}

export interface SendEmailResponse {
  success: boolean;
  message: string;
}
