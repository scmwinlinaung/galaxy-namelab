import type { Messages } from '../en';

const common: Messages['common'] = {
  nav: {
    home: 'ホーム',
    insight: 'インサイト',
    portfolios: 'ポートフォリオ',
    successStories: '成功事例',
    pricing: '料金',
    faq: 'よくある質問',
    about: '会社概要',
    inquiry: 'お問い合わせ',
    myOrders: 'ご注文履歴',
    login: 'ログイン',
    logout: 'ログアウト',
    toggleMenu: 'メニューの開閉',
  },
  header: {
    signedInAs: 'ログイン中',
    user: 'ユーザー',
    name: 'お名前',
    email: 'メールアドレス',
    notSet: '未設定',
  },
  language: {
    label: '言語',
    // Question on the checkout and inquiry forms.
    yours: 'ご希望の言語は？',
    yoursPlaceholder: '言語を選択してください',
    yoursHint: 'こちらの言語でご返信いたします。',
  },
  footer: {
    rights: '© {year} Galaxy NameLab. All Rights Reserved.',
    tagline: '宇宙のエネルギーで創り、星々に導かれて',
  },
  scrollToTop: 'ページの先頭へ',
  notFound: {
    title: 'ページが見つかりません',
    body: 'リンクが古いか、アドレスが間違っている可能性があります。',
    home: 'ホームに戻る',
  },
};

export default common;
