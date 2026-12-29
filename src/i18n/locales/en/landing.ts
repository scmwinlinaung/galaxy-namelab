// The Home page, written by the client (December 2026).
// {start}, {business} and {paid} are filled with prices from HomePage.tsx.
const landing = {
  hero: {
    badge: 'Galaxy NameLab — Cosmic Naming Science',
    titleLine1: 'Your Name Must Match',
    titleLine2: 'Your Birth Geometry.',
    hook: 'If you have worked hard for nearly a decade with exhausting effort, yet still feel stuck with no clear path forward, there is a **very strong chance** your current name is misaligned with your birth geometry.',
    ctaCheck: 'Check Your Name Free',
    ctaHow: 'See How It Works',
  },
  system: {
    title: 'The Geometry Behind Every Name',
    body: "Based on **Galaxy NameLab's** 28 years of research, every syllable of your name resonates with the planets in your birth chart. When those planetary angles align or clash, your life path responds:",
    goodTitle: 'Harmonious Angles',
    goodAngles: ['60° Sextile', '120° Trine'],
    goodItems: [
      'Your life path flows smoothly and naturally.',
      'Opportunities open up with less resistance.',
      'Clarity, confidence, and steady momentum.',
    ],
    badTitle: 'Conflicting Angles',
    badAngles: ['90° Square', '180° Opposition'],
    badItems: [
      'Your path feels filled with obstacles and friction.',
      'Hard work often meets dead ends or delays.',
      'Confusion, setbacks, and lost direction.',
    ],
  },
  story: {
    title: 'A Real-World Transformation: Mariah → Selena',
    paragraphs: [
      '**Mariah** (born Jan 22, 1985 at 4:20 PM) struggled relentlessly for over 15 years. Despite her continuous hard work, meaningful success always seemed just out of reach.',
      'When **Galaxy NameLab** analyzed her birth chart, the problem was clear: the letters of **"Mariah"** (Ma–ri–ah) fell directly on conflicting **90° (Square) and 180° (Opposition)** angles.',
      'We designed a new Fortune Nickname for her, **"Selena"** (Se–le–na), aligned precisely with auspicious **60° (Sextile) and 120° (Trine)** angles.',
    ],
    oldLabel: 'Old Name',
    oldAngles: '90° / 180° Clash',
    oldResult: 'Heavy resistance and blocked energy',
    oldDiagram: 'Diagram: Ma and ah sit 180° apart, and ri is at 90° to both.',
    newLabel: 'New Name',
    newAngles: '60° / 120° Harmony',
    newResult: 'Smooth flow and amplified opportunity',
    newDiagram: 'Diagram: Se to le is 60°, le to na is 60°, and Se to na is 120°.',
  },
  power: {
    title: 'See the Difference in Power',
    area: 'Life Area',
    oldLabel: 'Old Name',
    newLabel: 'Galaxy NameLab',
    // Same order as the scores in HomePage.tsx
    areas: ['Fortune', 'Finance', 'Career', 'Love', 'Social'],
    stars: '{count} out of 5 stars',
    caption: 'Today, Selena lives with renewed confidence, achieving consistent breakthroughs and lasting happiness.',
  },
  pricing: {
    title: 'A Small Investment for a Lifetime Shift',
    lead: 'How much did Selena invest to transform her path? Just **{paid}** (and today, you can start for only **{start}**).',
    body: 'Real change requires taking a small, meaningful step. Compare a modest one-time investment to the decades of opportunity it can unlock.',
    startingAt: 'Starting at',
    personalTitle: 'Fortune Nickname',
    personalBody: 'Personalized 60°/120° birth-chart alignment for daily life and social presence.',
    personalCta: 'Start for {start}',
    businessTitle: 'Business / Brand Name',
    businessBody: 'Strategic auspicious naming engineered for brand authority and growth.',
    businessCta: 'Explore Packages',
    checkFirst: 'Want to know about your current name first?',
  },
  rewrite: {
    titleLine1: 'Rewrite Your Story.',
    titleLine2: 'Everything Changes.',
    body: 'Your name is your identity frequency — the vibration that shapes your path, your confidence, your opportunities, and the way the world responds to you.',
    quote: '"We align your name. You bring the destiny."',
    note1Label: 'Important Note:',
    note1Title: 'Already have a nickname? Switching is easier than you think.',
    note1Body: 'You do **not** need to erase or give up your original name. Based on our real-world research, you can simply update the name on your existing social media account, or create a **brand-new account** under your new Fortune Nickname (preferred for even stronger results). Posting regularly helps your circle naturally recognize it. Within **6 to 12 months**, the energy of your new name awakens, bringing steady, positive shifts into your life.',
    note1Closing: 'It really is that simple.',
    note2Label: 'Important Note 2:',
    note2Title: "A Master Key — Not Aladdin's Lamp",
    note2Body: 'We believe in complete honesty: a new name is **not** a magic lamp that delivers automatic success without effort. What we hand you is a **Master Key**. It unlocks doors that were previously sealed shut, allowing your hard work, courage, and persistence to finally lead you into your rightful chamber of success.',
  },
  mission: {
    title: 'Built on 28 Years of Purpose — Not Just Profit',
    paragraphs: [
      'Over the past **28 years**, Galaxy NameLab has helped hundreds of thousands of individuals and thousands of businesses rebuild from setbacks and find clarity again.',
      'Our mission has never been solely about financial profit. It is about genuinely restoring broken momentum and guiding discouraged people and businesses back toward hope.',
      'All we ask is a modest measure of your trust. We will honor that trust with our deepest care and precision.',
    ],
    closing: 'Place your trust in us today, and let brighter tomorrows welcome you with open arms.',
    cta: 'Get Your Aligned Name Today',
  },
};

export type Landing = typeof landing;
export default landing;
