import common from './common';
import pricing from './pricing';
import checkout from './checkout';
import account from './account';
import home from './home';
import about from './about';
import inquiry from './inquiry';
import faq from './faq';
import portfolios from './portfolios';
import successStories from './successStories';
import success from './success';
import insight from './insight';

const en = {
  common,
  pricing,
  checkout,
  account,
  home,
  about,
  inquiry,
  faq,
  portfolios,
  successStories,
  success,
  insight,
};

export type Messages = typeof en;
export default en;
