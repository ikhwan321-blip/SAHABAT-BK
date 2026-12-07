import React from 'react';
import { schoolIdentity } from '../data/school';

export function SchoolCrest({
  className = 'w-10 h-10',
  useFull = false,
}: {
  className?: string;
  useFull?: boolean;
}) {
  return (
    <img
      src={useFull ? schoolIdentity.logoUrl : schoolIdentity.emblemLogoUrl}
      alt="Logo SAHABAT BK SMAN 1 Kota Tangerang Selatan"
      referrerPolicy="no-referrer"
      className={`object-contain select-none ${className}`}
    />
  );
}

export function HeroCampusScene() {
  return (
    <svg
      viewBox="0 0 1200 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="1200" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="45%" stopColor="#075E4B" />
          <stop offset="78%" stopColor="#0EA5E9" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="roofGrad" x1="650" y1="90" x2="1150" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#7C2D12" />
        </linearGradient>
        <linearGradient id="wallGrad" x1="650" y1="170" x2="1120" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id="lawnGrad" x1="500" y1="310" x2="1200" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>

      <rect width="1200" height="420" fill="url(#skyGrad)" />

      {/* Soft atmospheric sun glow & clouds */}
      <circle cx="960" cy="88" r="90" fill="#FEF3C7" fillOpacity="0.22" />
      <ellipse cx="770" cy="78" rx="110" ry="26" fill="#FFFFFF" fillOpacity="0.16" />
      <ellipse cx="1040" cy="64" rx="135" ry="28" fill="#FFFFFF" fillOpacity="0.14" />

      {/* Distant tree canopy silhouette */}
      <path
        d="M460 330C510 245 585 225 660 270C705 235 775 245 815 290L1200 290V360H460V330Z"
        fill="#065F46"
        fillOpacity="0.55"
      />

      {/* Main SMAN 1 Tangsel architectural wing */}
      <g transform="translate(560, 88)">
        {/* Left & Main two-story facade */}
        <rect x="75" y="102" width="445" height="145" rx="4" fill="url(#wallGrad)" />
        {/* Upper balcony & corridor shadow */}
        <rect x="75" y="164" width="445" height="10" fill="#CBD5E1" />
        <rect x="75" y="174" width="445" height="7" fill="#0F172A" fillOpacity="0.12" />

        {/* Terracotta hipped roof */}
        <polygon points="48,106 135,34 495,34 550,106" fill="url(#roofGrad)" />
        <polygon points="135,34 495,34 480,46 150,46" fill="#92400E" />
        {/* Roof fascia */}
        <rect x="52" y="102" width="494" height="8" rx="2" fill="#F1F5F9" />

        {/* Center entrance gable */}
        <polygon points="242,102 298,48 354,102" fill="#9A3412" />
        <polygon points="256,102 298,62 340,102" fill="#F8FAFC" />
        <circle cx="298" cy="86" r="7" fill="#064E3B" />

        {/* Upper floor classroom windows */}
        {[96, 146, 196, 260, 314, 376, 426, 476].map((wx) => (
          <g key={`u-${wx}`}>
            <rect x={wx} y="120" width="28" height="34" rx="2" fill="#142D4E" />
            <rect x={wx + 3} y="123" width="10" height="28" fill="#38BDF8" fillOpacity="0.45" />
            <rect x={wx + 15} y="123" width="10" height="28" fill="#38BDF8" fillOpacity="0.35" />
          </g>
        ))}

        {/* Ground floor windows & colonnade */}
        {[96, 146, 196, 376, 426, 476].map((wx) => (
          <g key={`l-${wx}`}>
            <rect x={wx} y="190" width="28" height="38" rx="2" fill="#1E293B" />
            <rect x={wx + 3} y="193" width="10" height="32" fill="#93C5FD" fillOpacity="0.38" />
            <rect x={wx + 15} y="193" width="10" height="32" fill="#93C5FD" fillOpacity="0.28" />
          </g>
        ))}

        {/* Main Entrance portico */}
        <rect x="255" y="182" width="86" height="65" fill="#E2E8F0" />
        <rect x="268" y="192" width="60" height="55" rx="2" fill="#064E3B" />
        <rect x="275" y="200" width="21" height="47" fill="#10B981" fillOpacity="0.35" />
        <rect x="300" y="200" width="21" height="47" fill="#10B981" fillOpacity="0.35" />

        {/* White structural pillars */}
        {[82, 132, 182, 248, 344, 412, 462, 508].map((px) => (
          <rect key={`p-${px}`} x={px} y="106" width="8" height="141" fill="#F8FAFC" />
        ))}
      </g>

      {/* Lush school courtyard & tropical trees */}
      <path d="M0 322C340 292 780 318 1200 288V420H0V322Z" fill="url(#lawnGrad)" />
      <path d="M520 348L1200 322V420H460L520 348Z" fill="#047857" fillOpacity="0.65" />

      {/* Courtyard flagpole */}
      <rect x="780" y="155" width="3" height="165" fill="#F8FAFC" />
      <rect x="783" y="157" width="34" height="11" fill="#DC2626" />
      <rect x="783" y="168" width="34" height="11" fill="#F8FAFC" />

      {/* Framing tropical foliage left & right */}
      <g opacity="0.92">
        <circle cx="535" cy="272" r="46" fill="#065F46" />
        <circle cx="572" cy="258" r="38" fill="#047857" />
        <circle cx="508" cy="296" r="34" fill="#10B981" fillOpacity="0.45" />
        <rect x="538" y="295" width="10" height="52" fill="#3F2E21" />
      </g>
      <g opacity="0.94">
        <circle cx="1138" cy="248" r="56" fill="#065F46" />
        <circle cx="1096" cy="272" r="42" fill="#047857" />
        <circle cx="1172" cy="280" r="46" fill="#10B981" fillOpacity="0.5" />
        <rect x="1134" y="280" width="12" height="65" fill="#3F2E21" />
      </g>

      {/* Left-to-right readability scrim */}
      <linearGradient id="heroScrim" x1="0" y1="0" x2="960" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#064E3B" stopOpacity="0.96" />
        <stop offset="48%" stopColor="#064E3B" stopOpacity="0.86" />
        <stop offset="78%" stopColor="#064E3B" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#064E3B" stopOpacity="0.08" />
      </linearGradient>
      <rect width="1200" height="420" fill="url(#heroScrim)" />
    </svg>
  );
}

export function PortraitAvatar({
  palette,
  size = 64,
  label,
}: {
  palette: {
    bg: string;
    coat?: string;
    accent: string;
    hair: string;
    skin: string;
    hijab?: boolean;
  };
  size?: number;
  label: string;
}) {
  const coatColor = palette.coat ?? palette.accent;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="rounded-full shrink-0"
      role="img"
      aria-label={label}
    >
      <circle cx="40" cy="40" r="40" fill={palette.bg} />
      {/* Shoulders / attire */}
      <path
        d="M14 78C16.5 61.5 26.8 54 40 54C53.2 54 63.5 61.5 66 78H14Z"
        fill={coatColor}
      />
      <path d="M33 54L40 66L47 54H33Z" fill="#FFFFFF" />
      {/* Hijab or Hair Back */}
      {palette.hijab ? (
        <path
          d="M21 38C21 24 29.5 16 40 16C50.5 16 59 24 59 38C59 48 56 58 49 62H31C24 58 21 48 21 38Z"
          fill={coatColor}
        />
      ) : (
        <path
          d="M24 34C24 22.5 31 16 40 16C49 16 56 22.5 56 34V39H24V34Z"
          fill={palette.hair}
        />
      )}
      {/* Neck */}
      <rect x="35" y="45" width="10" height="11" rx="4" fill={palette.skin} />
      {/* Face */}
      <ellipse cx="40" cy="36.5" rx="12.5" ry="14" fill={palette.skin} />
      {/* Hair front if no hijab */}
      {!palette.hijab && (
        <path
          d="M27.5 33C28 24 33.5 19.5 40.5 19.5C47 19.5 52 24 52.5 32C48.5 27.5 43.5 26 39 26.5C34.5 27 30.5 29 27.5 33Z"
          fill={palette.hair}
        />
      )}
      {/* Eyes & Smile */}
      <circle cx="35.2" cy="36" r="1.4" fill="#1E293B" />
      <circle cx="44.8" cy="36" r="1.4" fill="#1E293B" />
      <path
        d="M36 42C37.5 43.8 42.5 43.8 44 42"
        stroke="#9A5B44"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TeamMemberPhoto({
  photoUrl,
  photoPosition = 'center 42%',
  fullNameWithDegree,
  avatarPalette,
  variant = 'card',
}: {
  photoUrl?: string;
  photoPosition?: string;
  fullNameWithDegree: string;
  avatarPalette: {
    bg: string;
    coat?: string;
    accent: string;
    hair: string;
    skin: string;
    hijab?: boolean;
  };
  variant?: 'card' | 'compact';
}) {
  const [failed, setFailed] = React.useState(false);

  if (!photoUrl || failed) {
    if (variant === 'compact') {
      return (
        <PortraitAvatar
          palette={avatarPalette}
          size={80}
          label={`Foto ${fullNameWithDegree}`}
        />
      );
    }
    return (
      <div className="w-full aspect-[4/4.2] rounded-2xl bg-[#D1FAE5]/45 flex items-center justify-center">
        <PortraitAvatar
          palette={avatarPalette}
          size={120}
          label={`Foto ${fullNameWithDegree}`}
        />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-white/70 shadow-sm bg-[#FAF9F4]/60">
        <img
          src={photoUrl}
          alt={`Foto ${fullNameWithDegree}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover select-none"
          style={{ objectPosition: photoPosition }}
        />
      </div>
    );
  }

  return (
    <div className="w-full aspect-[4/4.2] rounded-2xl overflow-hidden border border-white/65 shadow-sm bg-[#064E3B]/10">
      <img
        src={photoUrl}
        alt={`Foto ${fullNameWithDegree}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover select-none transition-transform duration-300 group-hover:scale-[1.02]"
        style={{ objectPosition: photoPosition }}
      />
    </div>
  );
}

export function UniversityEmblem({
  shortName,
  name,
  logoUrl,
  brandColor,
}: {
  shortName: string;
  name?: string;
  logoUrl?: string;
  brandColor: string;
  accentColor?: string;
}) {
  const [failed, setFailed] = React.useState(false);

  if (!logoUrl || failed) {
    return (
      <div
        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-white px-0.5 leading-none ${
          shortName.length >= 5 ? 'text-[8.5px]' : 'text-[10px]'
        }`}
        style={{ backgroundColor: brandColor }}
        aria-hidden="true"
      >
        {shortName}
      </div>
    );
  }

  return (
    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-200/80 p-1 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden">
      <img
        src={logoUrl}
        alt={name ? `Logo ${name}` : `Logo ${shortName}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export function GraduationBannerVisual() {
  return (
    <svg
      viewBox="0 0 340 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gradCardBg" x1="0" y1="0" x2="340" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="60%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>
      </defs>
      <rect width="340" height="240" fill="url(#gradCardBg)" />
      <circle cx="275" cy="52" r="64" fill="#10B981" fillOpacity="0.12" />
      <circle cx="65" cy="195" r="78" fill="#F5B942" fillOpacity="0.15" />

      {/* Stacked books */}
      <g transform="translate(155, 118)">
        <rect x="8" y="64" width="136" height="22" rx="4" fill="#142D4E" />
        <rect x="14" y="69" width="124" height="12" rx="2" fill="#E2E8F0" />
        <rect x="18" y="42" width="122" height="22" rx="4" fill="#064E3B" />
        <rect x="24" y="47" width="110" height="12" rx="2" fill="#F8FAFC" />

        {/* Graduation Cap */}
        <polygon points="78,0 144,20 78,40 12,20" fill="#142D4E" />
        <rect x="44" y="24" width="68" height="18" rx="4" fill="#0F172A" />
        <path d="M128 24V48" stroke="#F5B942" strokeWidth="3" strokeLinecap="round" />
        <circle cx="128" cy="51" r="4.5" fill="#F5B942" />
      </g>
    </svg>
  );
}

export function DomainIllustration({
  type,
}: {
  type: 'pribadi' | 'sosial' | 'belajar' | 'karier';
}) {
  if (type === 'pribadi') {
    return (
      <svg viewBox="0 0 240 160" fill="none" className="w-full h-36" aria-hidden="true">
        <rect width="240" height="160" rx="16" fill="#ECFDF5" />
        <circle cx="120" cy="80" r="54" fill="#D1FAE5" />
        <circle cx="120" cy="64" r="20" fill="#064E3B" />
        <path d="M84 126C87 104 101 94 120 94C139 94 153 104 156 126H84Z" fill="#075E4B" />
        <path
          d="M158 46L164 56L175 58L167 66L169 77L158 72L147 77L149 66L141 58L152 56L158 46Z"
          fill="#F5B942"
        />
      </svg>
    );
  }
  if (type === 'sosial') {
    return (
      <svg viewBox="0 0 240 160" fill="none" className="w-full h-36" aria-hidden="true">
        <rect width="240" height="160" rx="16" fill="#EFF6FF" />
        <circle cx="88" cy="68" r="18" fill="#142D4E" />
        <circle cx="152" cy="68" r="18" fill="#064E3B" />
        <path d="M56 126C59 105 71 95 88 95C105 95 117 105 120 126H56Z" fill="#1E3A8A" />
        <path d="M120 126C123 105 135 95 152 95C169 95 181 105 184 126H120Z" fill="#10B981" />
        <rect x="96" y="28" width="48" height="22" rx="11" fill="#F5B942" />
      </svg>
    );
  }
  if (type === 'belajar') {
    return (
      <svg viewBox="0 0 240 160" fill="none" className="w-full h-36" aria-hidden="true">
        <rect width="240" height="160" rx="16" fill="#FEFCE8" />
        <rect x="46" y="42" width="148" height="86" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <path d="M120 46V124" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="62" y="60" width="42" height="8" rx="4" fill="#064E3B" />
        <rect x="62" y="76" width="36" height="6" rx="3" fill="#94A3B8" />
        <rect x="62" y="90" width="40" height="6" rx="3" fill="#94A3B8" />
        <circle cx="156" cy="78" r="18" fill="#D1FAE5" />
        <path d="M148 78L154 84L165 72" stroke="#064E3B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 160" fill="none" className="w-full h-36" aria-hidden="true">
      <rect width="240" height="160" rx="16" fill="#F0FDF4" />
      <path d="M44 124L96 86L134 104L192 48" stroke="#064E3B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="196,44 176,46 190,62" fill="#10B981" />
      <circle cx="96" cy="86" r="7" fill="#F5B942" />
      <circle cx="134" cy="104" r="7" fill="#142D4E" />
      <rect x="48" y="34" width="56" height="24" rx="8" fill="#142D4E" />
      <rect x="58" y="43" width="36" height="6" rx="3" fill="#F5B942" />
    </svg>
  );
}

export function GallerySceneVisual({
  sceneType,
  palette,
}: {
  sceneType: 'seminar' | 'campus-fair' | 'group-counseling' | 'student-workshop';
  palette: { primary: string; secondary: string; accent: string };
}) {
  return (
    <svg
      viewBox="0 0 400 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <rect width="400" height="240" fill={palette.secondary} />
      <circle cx="340" cy="40" r="72" fill={palette.accent} fillOpacity="0.18" />
      <circle cx="52" cy="208" r="64" fill={palette.primary} fillOpacity="0.1" />

      {sceneType === 'campus-fair' && (
        <g>
          <rect x="48" y="54" width="304" height="140" rx="12" fill="#FFFFFF" />
          <rect x="48" y="54" width="304" height="32" rx="12" fill={palette.primary} />
          <rect x="74" y="104" width="76" height="72" rx="8" fill={palette.secondary} />
          <rect x="162" y="104" width="76" height="72" rx="8" fill="#E0F2FE" />
          <rect x="250" y="104" width="76" height="72" rx="8" fill="#FEF3C7" />
          <circle cx="112" cy="130" r="14" fill={palette.primary} />
          <circle cx="200" cy="130" r="14" fill="#142D4E" />
          <circle cx="288" cy="130" r="14" fill={palette.accent} />
        </g>
      )}

      {sceneType === 'seminar' && (
        <g>
          <rect x="54" y="40" width="292" height="122" rx="10" fill={palette.primary} />
          <rect x="74" y="58" width="160" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="74" y="84" width="110" height="10" rx="4" fill={palette.accent} />
          <circle cx="290" cy="100" r="28" fill="#FFFFFF" fillOpacity="0.16" />
          {[80, 140, 200, 260, 320].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="192" r="14" fill={palette.primary} />
              <path d={`M${cx - 20} 226C${cx - 18} 210 ${cx + 18} 210 ${cx + 20} 226H${cx - 20}Z`} fill="#142D4E" />
            </g>
          ))}
        </g>
      )}

      {sceneType === 'group-counseling' && (
        <g>
          <ellipse cx="200" cy="142" rx="120" ry="52" fill="#FFFFFF" />
          <circle cx="120" cy="96" r="20" fill={palette.primary} />
          <circle cx="200" cy="82" r="22" fill="#142D4E" />
          <circle cx="280" cy="96" r="20" fill={palette.accent} />
          <rect x="150" y="128" width="100" height="28" rx="8" fill={palette.secondary} />
        </g>
      )}

      {sceneType === 'student-workshop' && (
        <g>
          <rect x="56" y="48" width="288" height="144" rx="14" fill="#FFFFFF" />
          <path d="M84 152L144 106L196 130L264 78L312 100" stroke={palette.primary} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="144" cy="106" r="9" fill={palette.accent} />
          <circle cx="196" cy="130" r="9" fill="#142D4E" />
          <circle cx="264" cy="78" r="9" fill="#10B981" />
        </g>
      )}
    </svg>
  );
}

export function AksaraOrnamentDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/30 to-white/45" />
      <svg width="36" height="14" viewBox="0 0 36 14" fill="none" className="shrink-0">
        <path
          d="M18 1L23 7L18 13L13 7L18 1Z"
          stroke="#D9AD50"
          strokeWidth="1.5"
          fill="#D1FAE5"
          fillOpacity="0.25"
        />
        <circle cx="6" cy="7" r="2" fill="#D1FAE5" fillOpacity="0.8" />
        <circle cx="30" cy="7" r="2" fill="#D1FAE5" fillOpacity="0.8" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/30 to-white/45" />
    </div>
  );
}

export function SidebarCampusSketch() {
  return (
    <svg
      viewBox="0 0 240 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sideSky" x1="0" y1="0" x2="240" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#075E4B" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill="url(#sideSky)" />
      <circle cx="192" cy="28" r="26" fill="#F5B942" fillOpacity="0.16" />
      <path d="M0 90C55 72 150 82 240 68V120H0V90Z" fill="#047857" fillOpacity="0.55" />
      <g transform="translate(88, 36)" opacity="0.88">
        <polygon points="10,20 74,4 138,20" fill="#B45309" />
        <rect x="18" y="20" width="112" height="44" rx="2" fill="#F8FAFC" fillOpacity="0.9" />
        <rect x="64" y="34" width="20" height="30" fill="#064E3B" />
        {[28, 44, 94, 110].map((x) => (
          <rect key={x} x={x} y="28" width="9" height="13" rx="1" fill="#142D4E" />
        ))}
      </g>
      <circle cx="42" cy="76" r="22" fill="#10B981" fillOpacity="0.35" />
      <circle cx="64" cy="84" r="16" fill="#059669" fillOpacity="0.55" />
    </svg>
  );
}

