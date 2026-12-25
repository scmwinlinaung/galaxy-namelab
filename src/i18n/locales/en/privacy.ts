// What the site and its server really collect: keep it true when that changes.
// {google}, {meta}, {optout} and {email} become links.
const privacy = {
  title: 'Privacy Policy',
  updated: 'Last updated: {date}',
  intro: 'This page explains what information Galaxy NameLab collects on this website, why we need it, and who receives it.',
  sections: [
    {
      title: 'Information you give us',
      items: [
        'Orders: your email, full name, gender, date, time and place of birth, how you will use the name, preferred name length and your language.',
        'Inquiries: your name, email, phone number (optional), topic, language and message.',
        'Accounts: your name, email and password. If you sign in with Google or Facebook, they give us your name, email and account ID.',
        'Name ideas and files you send us.',
      ],
    },
    {
      title: 'Information collected automatically',
      items: [
        'Our server records your IP address, browser type and the time of your visit.',
        'Cookies and browser storage keep you signed in, remember your language, hold your order details while a payment is completed, and help us measure how the website is used.',
      ],
    },
    {
      title: 'Google Analytics and Meta Pixel',
      items: [
        'Google Analytics shows us how visitors use the website: pages viewed, approximate location, device type, and steps such as opening the checkout. See {google}.',
        'Meta Pixel measures our Facebook and Instagram ads and helps show them to people who may be interested. See {meta}.',
        'We do not put your name, birth details or messages in the events we send to Google or Meta.',
        'You can block cookies in your browser settings, or install the {optout}.',
      ],
    },
    {
      title: 'How we use your information',
      items: [
        'To prepare your names and reports. Birth details are needed for our naming method.',
        'To process your order, reply to you and send emails about your order or inquiry.',
        'To improve the website and our advertising.',
      ],
    },
    {
      title: 'Who receives your information',
      items: [
        'Stripe processes payments. We do not see or store your full card number.',
        'Companies that provide our hosting, database and email services, and Google and Meta as described above. They may be in other countries.',
        'We do not sell your personal information.',
      ],
    },
    {
      title: 'How long we keep it, and your choices',
      items: [
        'We keep your information for as long as we need it to provide our service, support you and keep business records.',
        'To see, correct or delete your information, email {email}.',
      ],
    },
    {
      title: 'Ordering for someone else',
      items: [
        'If you give us another person\'s details, please make sure you have their permission. For a child, a parent or guardian should place the order.',
      ],
    },
    {
      title: 'Changes and contact',
      items: [
        'If we change this policy, we will update this page. Questions? Email {email}.',
      ],
    },
  ],
  links: {
    google: 'How Google uses information',
    meta: 'Meta Privacy Policy',
    optout: 'Google Analytics opt-out add-on',
  },
};

export default privacy;
