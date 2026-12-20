// Email types
export interface SendInquiryRequest {
  fullName: string;
  email: string;
  phone?: string;
  topic?: string;
  message: string;
  // Site language, so the visitor's receipt email is sent in it.
  language?: string;
  // The "Your Language?" answer (e.g. 'zh-HK'): what the team and the emails reply in.
  replyLanguage?: string;
}

export interface SendEmailResponse {
  success: boolean;
  message: string;
}
