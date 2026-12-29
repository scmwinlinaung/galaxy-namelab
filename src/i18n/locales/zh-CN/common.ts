import type { Messages } from '../en';

const common: Messages['common'] = {
  nav: {
    home: '首页',
    insight: '洞察',
    portfolios: '作品集',
    successStories: '成功案例',
    pricing: '价格',
    faq: '常见问题',
    about: '关于我们',
    inquiry: '咨询',
    myOrders: '我的订单',
    login: '登录',
    logout: '退出登录',
    toggleMenu: '切换菜单',
  },
  header: {
    signedInAs: '当前登录',
    user: '用户',
    name: '姓名',
    email: '电子邮箱',
    notSet: '未设置',
  },
  language: {
    label: '语言',
    // Question on the checkout and inquiry forms.
    yours: '您的语言？',
    yoursPlaceholder: '请选择您的语言',
    yoursHint: '我们将使用此语言回复您。',
  },
  footer: {
    rights: '© {year} Galaxy NameLab 版权所有。',
    tagline: '以宇宙能量精心打造，由星辰指引',
  },
  scrollToTop: '返回顶部',
  notFound: {
    title: '找不到此页面',
    body: '这个链接可能已失效，或地址输入有误。',
    home: '返回首页',
  },
};

export default common;
