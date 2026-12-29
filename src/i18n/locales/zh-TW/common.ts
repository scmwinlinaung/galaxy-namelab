import type { Messages } from '../en';

const common: Messages['common'] = {
  nav: {
    home: '首頁',
    insight: '洞察',
    portfolios: '作品集',
    successStories: '成功案例',
    pricing: '價格',
    faq: '常見問題',
    about: '關於我們',
    inquiry: '諮詢',
    myOrders: '我的訂單',
    login: '登入',
    logout: '登出',
    toggleMenu: '切換選單',
  },
  header: {
    signedInAs: '目前登入',
    user: '使用者',
    name: '姓名',
    email: '電子郵件',
    notSet: '未設定',
  },
  language: {
    label: '語言',
    // Question on the checkout and inquiry forms.
    yours: '您的語言？',
    yoursPlaceholder: '請選擇您的語言',
    yoursHint: '我們將以此語言回覆您。',
  },
  footer: {
    rights: '© {year} Galaxy NameLab 版權所有。',
    tagline: '以宇宙能量精心打造，由星辰指引',
  },
  scrollToTop: '回到頂端',
  notFound: {
    title: '找不到此頁面',
    body: '這個連結可能已失效，或網址輸入有誤。',
    home: '回到首頁',
  },
};

export default common;
