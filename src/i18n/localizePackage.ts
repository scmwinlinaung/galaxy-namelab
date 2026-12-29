import type { Package } from '@api/types/pricing';
import type { LanguageCode } from './languages';

// The database has no Hong Kong package text: use the Taiwan text with the few
// words Hong Kong writes differently swapped.
const toHongKong = <T,>(tr: T): T =>
  JSON.parse(JSON.stringify(tr).replace(/菁英/g, '精英').replace(/清單/g, '名單'));

// The database's Thai package text is a stiff literal translation: show natural
// wording instead. Whole sentences first, then phrases. Text that no longer
// matches (edited in the admin site) is shown as it is.
const THAI_WORDING: [string, string][] = [
  ['ด้วยเทคโนโลยี Galaxy และประสบการณ์กว่า 28 ปี เราจะขัดเกลาตัวเลือกเหล่านั้นและช่วยให้คุณค้นพบเพชรเม็ดงามที่สุดเพื่อเสริมพลังชะตาชีวิตของคุณ', 'ด้วยเทคโนโลยี Galaxy และประสบการณ์กว่า 28 ปี เราจะช่วยคัดชื่อที่ดีที่สุดจากตัวเลือกของคุณ เพื่อเสริมดวงให้คุณ'],
  ['การรับประกัน: แพ็กเกจนี้รับรองว่าคุณจะได้พบชื่อแห่งโชคลาภที่สมบูรณ์แบบและรับประกันผล ซึ่งตอบโจทย์ความพึงพอใจของคุณอย่างเต็มที่', 'รับประกัน: แพ็กเกจนี้คุณจะได้ชื่อมงคลที่สมบูรณ์แบบและถูกใจคุณจริงๆ'],
  ['โซลูชันการตั้งชื่อส่วนบุคคล', 'ตั้งชื่อส่วนบุคคล'],
  ['โซลูชันการตั้งชื่อธุรกิจ', 'ตั้งชื่อธุรกิจ'],
  ['ชื่อแห่งโชคลาภ', 'ชื่อมงคล'],
  ['จากรายชื่อของคุณ', 'จากรายชื่อที่คุณส่งมา'],
  ['ประโยชน์รวม:', 'รวมแล้วคุณจะได้'],
  ['ชื่อทรงพลัง', 'ชื่อที่มีพลัง'],
  ['ส่งชื่อได้ไม่จำกัดตามแนวทางของเรา ระยะเวลาให้คำปรึกษา 1 เดือน', 'ส่งชื่อมาให้ตรวจได้ไม่จำกัดตามแนวทางของเรา ให้คำปรึกษานาน 1 เดือน'],
];

const naturalThai = (text: string | undefined) =>
  text && THAI_WORDING.reduce((out, [from, to]) => out.split(from).join(to), text);

// Returns a copy of the package with its customer-facing text in `lang`,
// using Package.translations from the API. Missing fields stay English.
// Codes, prices and policies are never translated. Use the ORIGINAL package
// for analytics/checkout so tracking names stay consistent.
export const localizePackage = (pkg: Package, lang: LanguageCode): Package => {
  if (lang === 'en') return pkg;
  const taiwan = pkg.translations?.['zh-TW'];
  const tr = pkg.translations?.[lang] ?? (lang === 'zh-HK' && taiwan ? toHongKong(taiwan) : undefined);
  if (!tr) return pkg;
  const say = lang === 'th' ? naturalThai : (text: string | undefined) => text;
  return {
    ...pkg,
    categoryName: say(tr.categoryName) || pkg.categoryName,
    path: {
      ...pkg.path,
      name: say(tr.path?.name) || pkg.path?.name,
      description: say(tr.path?.description) || pkg.path?.description,
    },
    plan: { ...pkg.plan, name: tr.plan?.name || pkg.plan?.name },
    expectedOutcome: say(tr.expectedOutcome) || pkg.expectedOutcome,
    description: say(tr.description) || pkg.description,
  };
};
