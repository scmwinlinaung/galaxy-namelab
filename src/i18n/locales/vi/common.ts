import type { Messages } from '../en';

const common: Messages['common'] = {
  nav: {
    home: 'Trang chủ',
    insight: 'Góc nhìn',
    portfolios: 'Dự án',
    successStories: 'Thành công',
    pricing: 'Bảng giá',
    faq: 'Hỏi đáp',
    about: 'Giới thiệu',
    inquiry: 'Liên hệ',
    myOrders: 'Đơn hàng',
    login: 'Đăng nhập',
    logout: 'Đăng xuất',
    toggleMenu: 'Mở/đóng menu',
  },
  header: {
    signedInAs: 'Đăng nhập với tên',
    user: 'Người dùng',
    name: 'Họ tên',
    email: 'Email',
    notSet: 'Chưa thiết lập',
  },
  language: {
    label: 'Ngôn ngữ',
    // Question on the checkout and inquiry forms.
    yours: 'Ngôn ngữ của bạn?',
    yoursPlaceholder: 'Chọn ngôn ngữ của bạn',
    yoursHint: 'Chúng tôi sẽ trả lời bạn bằng ngôn ngữ này.',
  },
  footer: {
    rights: '© {year} Galaxy NameLab. Bảo lưu mọi quyền.',
    tagline: 'Được tạo nên từ năng lượng vũ trụ và dẫn lối bởi các vì sao',
  },
  scrollToTop: 'Lên đầu trang',
  notFound: {
    title: 'Không tìm thấy trang',
    body: 'Liên kết này có thể đã cũ hoặc bị gõ sai.',
    home: 'Về trang chủ',
  },
};

export default common;
