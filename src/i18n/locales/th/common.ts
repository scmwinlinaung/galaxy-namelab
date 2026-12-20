import type { Messages } from '../en';

const common: Messages['common'] = {
  nav: {
    home: 'หน้าแรก',
    insight: 'อินไซต์',
    portfolios: 'ผลงาน',
    successStories: 'ความสำเร็จ',
    pricing: 'ราคา',
    faq: 'คำถาม',
    about: 'เกี่ยวกับเรา',
    inquiry: 'ติดต่อสอบถาม',
    myOrders: 'คำสั่งซื้อ',
    login: 'เข้าสู่ระบบ',
    logout: 'ออกจากระบบ',
    toggleMenu: 'เปิด/ปิดเมนู',
  },
  header: {
    signedInAs: 'เข้าสู่ระบบในชื่อ',
    user: 'ผู้ใช้',
    name: 'ชื่อ',
    email: 'อีเมล',
    notSet: 'ยังไม่ได้ตั้งค่า',
  },
  language: {
    label: 'ภาษา',
    // Question on the checkout and inquiry forms.
    yours: 'ภาษาของคุณ?',
    yoursPlaceholder: 'เลือกภาษาของคุณ',
    yoursHint: 'เราจะตอบกลับคุณเป็นภาษานี้',
  },
  footer: {
    rights: '© {year} Galaxy NameLab สงวนลิขสิทธิ์',
    tagline: 'สร้างสรรค์ด้วยพลังแห่งจักรวาลและนำทางโดยดวงดาว',
  },
  scrollToTop: 'เลื่อนขึ้นด้านบน',
};

export default common;
