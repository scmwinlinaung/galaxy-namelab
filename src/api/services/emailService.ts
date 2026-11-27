import { httpClient } from '../utils/httpClient';
import { ApiResponse, SendInquiryRequest, SendEmailResponse } from '../types';

// Email service
export class EmailService {
  // Submit the inquiry form. The server builds and sends both the team
  // notification and the visitor's receipt from these fields.
  static async sendInquiry(data: SendInquiryRequest): Promise<ApiResponse<SendEmailResponse>> {
    return httpClient.post<SendEmailResponse>('/mail/inquiry', data);
  }
}
