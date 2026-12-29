import type { Messages } from '../en';

const common: Messages['common'] = {
  nav: {
    home: '홈',
    insight: '인사이트',
    portfolios: '포트폴리오',
    successStories: '성공 사례',
    pricing: '요금',
    faq: '자주 묻는 질문',
    about: '회사 소개',
    inquiry: '문의하기',
    myOrders: '내 주문',
    login: '로그인',
    logout: '로그아웃',
    toggleMenu: '메뉴 열기/닫기',
  },
  header: {
    signedInAs: '로그인 계정',
    user: '사용자',
    name: '이름',
    email: '이메일',
    notSet: '설정되지 않음',
  },
  language: {
    label: '언어',
    // Question on the checkout and inquiry forms.
    yours: '사용하시는 언어는?',
    yoursPlaceholder: '언어를 선택해 주세요',
    yoursHint: '선택하신 언어로 답변드리겠습니다.',
  },
  footer: {
    rights: '© {year} Galaxy NameLab. All Rights Reserved.',
    tagline: '우주의 에너지로 빚어내고 별의 인도를 받습니다',
  },
  scrollToTop: '맨 위로',
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    body: '오래된 링크이거나 주소가 잘못되었을 수 있습니다.',
    home: '홈으로 돌아가기',
  },
};

export default common;
