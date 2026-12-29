import React from 'react';

// The client's two sketches, drawn on a birth-chart wheel. All angles are exact:
// centre (160,160), wheel radius 110.
interface DiagramProps {
    description: string;
}

const Wheel: React.FC = () => (
    <g stroke="currentColor" fill="none" className="text-primary-200" opacity="0.28">
        <circle cx="160" cy="160" r="110" />
        <circle cx="160" cy="160" r="138" strokeDasharray="1 7" strokeLinecap="round" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="160" y1="44" x2="160" y2="56" transform={`rotate(${i * 30} 160 160)`} />
        ))}
    </g>
);

const Arrow: React.FC<{ id: string; color: string }> = ({ id, color }) => (
    <defs>
        <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1 1.5 8.5 5 1 8.5" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
    </defs>
);

const Syllable: React.FC<{ x: number; y: number; color: string; children: string }> = ({ x, y, color, children }) => (
    <g>
        <circle cx={x} cy={y} r="24" fill="#180728" stroke={color} strokeWidth="2.5" />
        <text x={x} y={y} dy="0.35em" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700" fontFamily="var(--font-body)">{children}</text>
    </g>
);

const Angle: React.FC<{ x: number; y: number; color: string; size?: number; children: string }> = ({ x, y, color, size = 18, children }) => (
    <text x={x} y={y} dy="0.35em" textAnchor="middle" fill={color} fontSize={size} fontWeight="700" fontFamily="var(--font-body)">{children}</text>
);

const RED = '#fb7185';
const RED_TEXT = '#fecdd3';
const GOLD = '#fbbf24';
const EMERALD = '#34d399';

// Ma and ah opposite each other (180°), ri square to both (90°).
export const MariahDiagram: React.FC<DiagramProps> = ({ description }) => (
    <svg viewBox="0 0 320 320" role="img" aria-label={description} className="w-full max-w-[320px] mx-auto">
        <Arrow id="clash-arrow" color={RED_TEXT} />
        <Wheel />
        <g stroke={RED} strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M50 160H270M160 50V270" />
            <path d="M138 160V182H160M182 160V182H160" strokeWidth="2" />
        </g>
        <path d="M82 142H238" stroke={RED_TEXT} strokeWidth="2" fill="none" markerStart="url(#clash-arrow)" markerEnd="url(#clash-arrow)" />
        <rect x="128" y="98" width="64" height="32" rx="16" fill="#180728" stroke={RED} strokeWidth="1.5" />
        <Angle x={161} y={114} color={RED_TEXT}>180°</Angle>
        <Angle x={116} y={200} color={RED_TEXT}>90°</Angle>
        <Angle x={206} y={200} color={RED_TEXT}>90°</Angle>
        <Syllable x={50} y={160} color={RED}>Ma</Syllable>
        <Syllable x={270} y={160} color={RED}>ah</Syllable>
        <Syllable x={160} y={270} color={RED}>ri</Syllable>
    </svg>
);

// Se, le and na 60° apart, so Se to na is 120°.
export const SelenaDiagram: React.FC<DiagramProps> = ({ description }) => (
    <svg viewBox="0 0 320 320" role="img" aria-label={description} className="w-full max-w-[320px] mx-auto">
        <Arrow id="harmony-arrow" color={EMERALD} />
        <Wheel />
        <path d="M160 160H50A110 110 0 0 1 215 64.74Z" fill={GOLD} opacity="0.1" />
        <g stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M50 160H160L215 64.74M160 160L105 64.74" />
            <path d="M122 160A38 38 0 0 1 179 127.1" strokeWidth="2" />
        </g>
        <path d="M82 176H169.2L212 101.9" stroke={EMERALD} strokeWidth="2" fill="none" strokeLinejoin="round" markerStart="url(#harmony-arrow)" markerEnd="url(#harmony-arrow)" />
        <Angle x={106} y={129} color="#fde68a">60°</Angle>
        <Angle x={160} y={98} color="#fde68a">60°</Angle>
        <Angle x={178} y={200} color="#6ee7b7" size={22}>120°</Angle>
        <Syllable x={50} y={160} color={GOLD}>Se</Syllable>
        <Syllable x={105} y={64.74} color={GOLD}>le</Syllable>
        <Syllable x={215} y={64.74} color={GOLD}>na</Syllable>
    </svg>
);
