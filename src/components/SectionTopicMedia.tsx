import { useState } from 'react';
import type { ArticleSection, SectionVisualKey } from '../types/content';

interface SectionTopicMediaProps {
  section: ArticleSection;
  stepNumber: number;
}

/**
 * Renders the compact 90x90 square topic image on the left of each article section.
 *
 * When `section.imageUrl` is supplied (locally or via Supabase Storage),
 * it renders a crisp 90x90 rounded `object-cover` photo.
 * When a dedicated section photo is not yet provided, it renders a topic-matched
 * visual in the official GORGEOUS Sage Green (#849087), Soft Rose-Peach (#F8A29E),
 * and subtle gold palette so every slot remains cohesive and easy to replace later.
 */
export function SectionTopicMedia({ section, stepNumber }: SectionTopicMediaProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (section.imageUrl && !imgFailed) {
    return (
      <div
        data-image-slot={section.imageTopicKey}
        className="h-[90px] w-[90px] shrink-0 overflow-hidden rounded-xl border border-[#D6B282]/45 bg-[#FAF6F1] shadow-xs"
      >
        <img
          src={section.imageUrl}
          alt={section.imageAlt}
          width={90}
          height={90}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const isRoseTint = stepNumber % 2 === 0;

  return (
    <div
      role="img"
      aria-label={section.imageAlt}
      data-image-slot={section.imageTopicKey}
      className={`relative flex h-[90px] w-[90px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border shadow-xs select-none ${
        isRoseTint
          ? 'bg-[#FDF2F1] border-[#F8A29E]/55'
          : 'bg-[#EEF2EF] border-[#849087]/45'
      }`}
    >
      <TopicMotif visualKey={section.visualKey} />
      <span
        className={`mt-1.5 font-sans text-[10px] font-semibold tracking-[0.14em] tabular-nums ${
          isRoseTint ? 'text-[#B85A56]' : 'text-[#4A594E]'
        }`}
      >
        {String(stepNumber).padStart(2, '0')}
      </span>
    </div>
  );
}

function TopicMotif({ visualKey }: { visualKey: SectionVisualKey }) {
  const strokeSage = '#4A594E';
  const accentRose = '#F8A29E';
  const deepRose = '#C96E6A';
  const subtleGold = '#C9A474';

  switch (visualKey) {
    case 'cleanse':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M24 8C24 8 13 20.5 13 28.5C13 34.85 17.92 40 24 40C30.08 40 35 34.85 35 28.5C35 20.5 24 8 24 8Z"
            fill={accentRose}
            fillOpacity="0.32"
            stroke={strokeSage}
            strokeWidth="1.5"
          />
          <path
            d="M19.5 29.5C19.5 32.5 21.6 34.8 24.5 35.2"
            stroke={deepRose}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'serum':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect
            x="20"
            y="8"
            width="8"
            height="6"
            rx="2"
            stroke={subtleGold}
            strokeWidth="1.5"
          />
          <path
            d="M21 14H27L28 19H20L21 14Z"
            fill={accentRose}
            fillOpacity="0.45"
            stroke={strokeSage}
            strokeWidth="1.4"
          />
          <rect
            x="16"
            y="19"
            width="16"
            height="20"
            rx="4"
            fill="#FFFDF9"
            stroke={strokeSage}
            strokeWidth="1.5"
          />
          <circle cx="24" cy="29" r="3.5" fill={accentRose} fillOpacity="0.8" />
        </svg>
      );

    case 'moisturizer':
    case 'night-cream':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect
            x="13"
            y="15"
            width="22"
            height="5"
            rx="2"
            fill={accentRose}
            fillOpacity="0.45"
            stroke={subtleGold}
            strokeWidth="1.5"
          />
          <path
            d="M14 20H34V32C34 35.31 31.31 38 28 38H20C16.69 38 14 35.31 14 32V20Z"
            fill="#FFFDF9"
            stroke={strokeSage}
            strokeWidth="1.5"
          />
          <path
            d="M19 28.5C21 26.8 27 26.8 29 28.5"
            stroke={deepRose}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sunscreen':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="8.5"
            fill={accentRose}
            fillOpacity="0.45"
            stroke={subtleGold}
            strokeWidth="1.5"
          />
          <path
            d="M24 9V12.5M24 35.5V39M9 24H12.5M35.5 24H39M13.4 13.4L15.9 15.9M32.1 32.1L34.6 34.6M34.6 13.4L32.1 15.9M15.9 32.1L13.4 34.6"
            stroke={strokeSage}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'routine':
    case 'products':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="13"
            stroke={subtleGold}
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path
            d="M24 14C20 18.5 19.5 24 24 29C28.5 24 28 18.5 24 14Z"
            fill={accentRose}
            fillOpacity="0.45"
            stroke={strokeSage}
            strokeWidth="1.4"
          />
          <path d="M24 29V34" stroke={strokeSage} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'eye-cream':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M10 24C14 17.5 20 15.5 24 15.5C28 15.5 34 17.5 38 24C34 30.5 28 32.5 24 32.5C20 32.5 14 30.5 10 24Z"
            fill="#FFFDF9"
            stroke={strokeSage}
            strokeWidth="1.5"
          />
          <circle
            cx="24"
            cy="24"
            r="4.5"
            fill={accentRose}
            fillOpacity="0.55"
            stroke={strokeSage}
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'lip-balm':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect
            x="19"
            y="21"
            width="10"
            height="17"
            rx="2"
            fill="#FFFDF9"
            stroke={strokeSage}
            strokeWidth="1.5"
          />
          <path
            d="M20.5 21V14.5C20.5 12.6 22 11 24 11C26 11 27.5 12.6 27.5 14.5V21H20.5Z"
            fill={accentRose}
            fillOpacity="0.7"
            stroke={subtleGold}
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'scalp-oily':
    case 'scalp-dry':
    case 'scalp-normal':
    case 'scalp-sensitive':
    case 'scalp-identify':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M12 31C15 26 20 24 24 24C28 24 33 26 36 31"
            stroke={strokeSage}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M17 26C17 19 19.5 13 24 10C28.5 13 31 19 31 26"
            fill={
              visualKey === 'scalp-sensitive'
                ? accentRose
                : visualKey === 'scalp-oily'
                  ? '#849087'
                  : accentRose
            }
            fillOpacity={visualKey === 'scalp-normal' ? '0.24' : '0.38'}
            stroke={strokeSage}
            strokeWidth="1.5"
          />
          <path d="M24 10V24" stroke={deepRose} strokeWidth="1.4" strokeLinecap="round" />
          {visualKey === 'scalp-dry' && <circle cx="24" cy="34" r="2.2" fill={accentRose} />}
          {visualKey === 'scalp-oily' && (
            <circle cx="24" cy="18" r="2.5" fill={deepRose} fillOpacity="0.8" />
          )}
          {visualKey === 'scalp-identify' && (
            <circle cx="33" cy="16" r="3.5" stroke={subtleGold} strokeWidth="1.5" />
          )}
        </svg>
      );

    case 'skin-tones':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle cx="14" cy="18" r="5" fill="#F5DFD0" stroke={strokeSage} strokeWidth="1.1" />
          <circle cx="24" cy="18" r="5" fill="#E8C3A8" stroke={strokeSage} strokeWidth="1.1" />
          <circle cx="34" cy="18" r="5" fill="#D5A684" stroke={strokeSage} strokeWidth="1.1" />
          <circle cx="14" cy="30" r="5" fill="#B9835C" stroke={strokeSage} strokeWidth="1.1" />
          <circle cx="24" cy="30" r="5" fill="#8E5B3C" stroke={strokeSage} strokeWidth="1.1" />
          <circle cx="34" cy="30" r="5" fill="#5D3A24" stroke={strokeSage} strokeWidth="1.1" />
        </svg>
      );

    case 'undertone':
    case 'undertone-identify':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle
            cx="18"
            cy="19"
            r="6.5"
            fill="#F2C894"
            fillOpacity="0.85"
            stroke={strokeSage}
            strokeWidth="1.2"
          />
          <circle
            cx="30"
            cy="19"
            r="6.5"
            fill={accentRose}
            fillOpacity="0.82"
            stroke={strokeSage}
            strokeWidth="1.2"
          />
          <circle
            cx="18"
            cy="30"
            r="6.5"
            fill="#DFC3B0"
            fillOpacity="0.85"
            stroke={strokeSage}
            strokeWidth="1.2"
          />
          <circle
            cx="30"
            cy="30"
            r="6.5"
            fill="#9BA993"
            fillOpacity="0.85"
            stroke={strokeSage}
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'foundation-match':
    case 'foundation':
    case 'primer':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect
            x="21"
            y="9"
            width="6"
            height="5"
            rx="1.5"
            stroke={subtleGold}
            strokeWidth="1.4"
          />
          <rect
            x="17"
            y="14"
            width="14"
            height="24"
            rx="3"
            fill="#FFFDF9"
            stroke={strokeSage}
            strokeWidth="1.5"
          />
          <rect
            x="20"
            y="20"
            width="8"
            height="12"
            rx="1.5"
            fill={visualKey === 'primer' ? '#849087' : accentRose}
            fillOpacity="0.48"
          />
        </svg>
      );

    case 'concealer':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect
            x="20"
            y="9"
            width="8"
            height="10"
            rx="2"
            fill="#849087"
            fillOpacity="0.3"
            stroke={subtleGold}
            strokeWidth="1.4"
          />
          <rect
            x="20"
            y="19"
            width="8"
            height="19"
            rx="2.5"
            fill={accentRose}
            fillOpacity="0.45"
            stroke={strokeSage}
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'compact-powder':
    case 'bronzer':
    case 'blush':
    case 'highlighter':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="13"
            fill="#FFFDF9"
            stroke={subtleGold}
            strokeWidth="1.5"
          />
          <circle
            cx="24"
            cy="24"
            r="8.5"
            fill={
              visualKey === 'blush'
                ? accentRose
                : visualKey === 'bronzer'
                  ? '#C79472'
                  : visualKey === 'highlighter'
                    ? '#F3DFC1'
                    : '#E8D5C4'
            }
            fillOpacity={visualKey === 'blush' ? '0.7' : '0.75'}
            stroke={strokeSage}
            strokeWidth="1.1"
          />
        </svg>
      );
  }
}
