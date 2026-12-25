import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import { useT } from '../../i18n/I18nProvider';
import { fmt } from '../../i18n/format';
import { ROUTES } from '../../constants';

const CONTACT_EMAIL = 'consult@galaxynamelab.com';

const Footer: React.FC = () => {
    const t = useT();
    const links = [
        { to: ROUTES.PRICING, label: t.common.nav.pricing },
        { to: ROUTES.SUCCESS_STORIES, label: t.common.nav.successStories },
        { to: ROUTES.PORTFOLIOS, label: t.common.nav.portfolios },
        { to: ROUTES.FAQ, label: t.common.nav.faq },
        { to: ROUTES.ABOUT, label: t.common.nav.about },
        { to: ROUTES.INQUIRY, label: t.common.nav.inquiry },
        { to: ROUTES.PRIVACY, label: t.privacy.title },
    ];

    return (
        <footer className="w-full bg-primary-950 border-t border-primary-600/30 px-6 pt-10 pb-8">
            <div className="max-w-5xl mx-auto flex flex-col items-center gap-6 text-center">
                <nav aria-label="Footer">
                    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
                        {links.map((l) => (
                            <li key={l.to}>
                                <Link
                                    to={l.to}
                                    className="inline-block py-2 text-sm font-medium text-primary-100 hover:text-white transition-colors"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 py-2 text-sm text-primary-200 hover:text-white transition-colors"
                >
                    <FiMail className="w-4 h-4" aria-hidden="true" />
                    {CONTACT_EMAIL}
                </a>

                <div className="space-y-1 text-sm">
                    <p className="text-primary-200">{fmt(t.common.footer.rights, { year: new Date().getFullYear() })}</p>
                    <p className="text-primary-200/80">{t.common.footer.tagline}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
