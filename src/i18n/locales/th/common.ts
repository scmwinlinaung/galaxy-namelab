import type { Messages } from '../en';

const common: Messages['common'] = {
  nav: {
    home: 'หน้าแรก',
    insight: 'วิเคราะห์ชื่อ',
    portfolios: 'ผลงาน',
    successStories: 'ความสำเร็จ',
    pricing: 'ราคา',
    faq: 'คำถามพบบ่อย',
    about: 'เกี่ยวกับเรา',
    inquiry: 'ติดต่อสอบถาม',
    myOrders: 'คำสั่งซื้อ',
    login: 'เข้าสู่ระบบ',
    logout: 'ออกจากระบบ',
    toggleMenu: 'เปิด/ปิดเมนู',
  },
  header: {
    signedInAs: 'เข้าสู่ระบบโดย',
    user: 'ผู้ใช้',
    name: 'ชื่อ',
    email: 'อีเมล',
    notSet: 'ยังไม่ระบุ',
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
    tagline: 'สร้างด้วยพลังจักรวาล โดยมีดวงดาวนำทาง',
  },
  scrollToTop: 'กลับขึ้นด้านบน',
  notFound: {
    title: 'ไม่พบหน้านี้',
    body: 'ลิงก์นี้อาจเก่าแล้วหรือพิมพ์ผิด กลับไปเริ่มที่หน้าแรกได้เลย',
    home: 'กลับหน้าแรก',
  },
};

export default common;
