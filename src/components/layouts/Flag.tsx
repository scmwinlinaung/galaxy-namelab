import React from 'react';
import type { LocaleChoice } from '../../i18n/languages';

// Small inline SVG flags for the language switcher. Inline SVG (not emoji)
// so they render the same on Windows, which has no emoji flags.
// All drawn on a 30x20 (3:2) canvas.

const star = (cx: number, cy: number, r: number, rotateDeg = 0): string => {
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.382;
        const a = ((-90 + rotateDeg + i * 36) * Math.PI) / 180;
        pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(' ');
};

// A sun with `rays` triangular rays (outer tips at r, valleys at inner).
const sunRays = (cx: number, cy: number, r: number, inner: number, rays: number): string => {
    const pts: string[] = [];
    for (let i = 0; i < rays * 2; i++) {
        const rad = i % 2 === 0 ? r : inner;
        const a = ((-90 + (i * 180) / rays) * Math.PI) / 180;
        pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(' ');
};

// Angle (deg) from a small star to the big star on the China flag, so each
// small star points at it.
const towards = (x: number, y: number, tx: number, ty: number) =>
    (Math.atan2(ty - y, tx - x) * 180) / Math.PI + 90;

// One bauhinia petal for the Hong Kong flag, pointing up from the centre
// (0,0): a curved teardrop with a small red star and a red stamen line.
const BAUHINIA_PETAL = (
    <>
        <path d="M0 0 C-2.9 -0.9 -3.3 -4.9 -0.6 -6.6 C0.3 -7.1 1.4 -6.8 1.3 -5.9 C0.2 -4.6 1.6 -2.4 0 0 Z" fill="#fff" />
        <path d="M-0.15 -0.6 C-1.2 -2.2 -1.1 -3.4 -0.6 -4.2" stroke="#DE2910" strokeWidth="0.28" fill="none" />
        <polygon points={star(-0.75, -4.55, 0.75)} fill="#DE2910" />
    </>
);

const FLAGS: Record<LocaleChoice, React.ReactNode> = {
    en: (
        <>
            <rect width="30" height="20" fill="#fff" />
            {Array.from({ length: 7 }).map((_, i) => (
                <rect key={i} y={(i * 20) / 6.5} width="30" height={20 / 13} fill="#B22234" />
            ))}
            <rect width="12" height={(20 / 13) * 7} fill="#3C3B6E" />
            {[1.6, 4.2, 6.8, 9.4].flatMap((x, ci) =>
                [1.6, 4.2, 6.8, 9.4].map((y, ri) =>
                    (ci + ri) % 2 === 0 ? <circle key={`${x}-${y}`} cx={x + 0.6} cy={y} r="0.55" fill="#fff" /> : null,
                ),
            )}
        </>
    ),
    th: (
        <>
            <rect width="30" height="20" fill="#A51931" />
            <rect y={20 / 6} width="30" height={(20 / 6) * 4} fill="#F4F5F8" />
            <rect y={(20 / 6) * 2} width="30" height={(20 / 6) * 2} fill="#2D2A4A" />
        </>
    ),
    'zh-CN': (
        <>
            <rect width="30" height="20" fill="#EE1C25" />
            <polygon points={star(5, 5, 3)} fill="#FFFF00" />
            {[
                [10, 2],
                [12, 4],
                [12, 7],
                [10, 9],
            ].map(([x, y]) => (
                <polygon key={`${x}-${y}`} points={star(x, y, 1, towards(x, y, 5, 5))} fill="#FFFF00" />
            ))}
        </>
    ),
    'zh-TW': (
        // Taiwan flag (Traditional Chinese): blue canton with a 12-ray white sun.
        <>
            <rect width="30" height="20" fill="#FE0000" />
            <rect width="15" height="10" fill="#000095" />
            <polygon points={sunRays(7.5, 5, 3.75, 2.05, 12)} fill="#fff" />
            <circle cx="7.5" cy="5" r="2.15" fill="#000095" />
            <circle cx="7.5" cy="5" r="1.9" fill="#fff" />
        </>
    ),
    'zh-HK': (
        // Hong Kong flag: white five-petal bauhinia on red.
        <>
            <rect width="30" height="20" fill="#DE2910" />
            <g transform="translate(15 10)">
                {[0, 72, 144, 216, 288].map((deg) => (
                    <g key={deg} transform={`rotate(${deg})`}>{BAUHINIA_PETAL}</g>
                ))}
            </g>
        </>
    ),
    vi: (
        <>
            <rect width="30" height="20" fill="#DA251D" />
            <polygon points={star(15, 10.4, 6)} fill="#FFFF00" />
        </>
    ),
    ko: (
        <>
            <rect width="30" height="20" fill="#fff" />
            <g transform="translate(15 10) rotate(33.7)">
                <circle r="5" fill="#0047A0" />
                <path d="M-5 0 A5 5 0 0 1 5 0 A2.5 2.5 0 0 0 0 0 A2.5 2.5 0 0 1 -5 0 Z" fill="#CD2E3A" />
            </g>
            {/* trigrams: ☰ top-left, ☷ bottom-right, ☵ top-right, ☲ bottom-left (true = broken bar) */}
            {[
                { x: 6.2, y: 4.6, r: -56.3, bars: [false, false, false] },
                { x: 23.8, y: 15.4, r: -56.3, bars: [true, true, true] },
                { x: 23.8, y: 4.6, r: 56.3, bars: [true, false, true] },
                { x: 6.2, y: 15.4, r: 56.3, bars: [false, true, false] },
            ].map((t, i) => (
                <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.r})`} fill="#000">
                    {t.bars.map((split, b) =>
                        split ? (
                            <g key={b}>
                                <rect x="-2.5" y={-2 + b * 1.5} width="2.2" height="1" />
                                <rect x="0.3" y={-2 + b * 1.5} width="2.2" height="1" />
                            </g>
                        ) : (
                            <rect key={b} x="-2.5" y={-2 + b * 1.5} width="5" height="1" />
                        ),
                    )}
                </g>
            ))}
        </>
    ),
    ja: (
        <>
            <rect width="30" height="20" fill="#fff" />
            <circle cx="15" cy="10" r="6" fill="#BC002D" />
        </>
    ),
};

interface FlagProps {
    code: LocaleChoice;
    className?: string;
}

const Flag: React.FC<FlagProps> = ({ code, className = 'w-6 h-4' }) => (
    <svg
        viewBox="0 0 30 20"
        className={`${className} shrink-0 rounded-[3px] ring-1 ring-white/25 shadow-sm`}
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="none"
    >
        {FLAGS[code]}
    </svg>
);

export default Flag;
