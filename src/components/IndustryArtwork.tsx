interface IndustryArtworkProps {
  slug: string
  className?: string
}

/**
 * Bespoke editorial vector artwork for each of Kflex's 5 core industry verticals.
 * Harmonized around Kflex Signal Red (#E30016), Obsidian (#161C23), warm cream tones,
 * and subtle packaging-category accents—zero generic stock icons.
 */
export function IndustryArtwork({ slug, className = '' }: IndustryArtworkProps) {
  switch (slug) {
    case 'snacks-and-namkeen':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#FFF4E6] via-[#FDEBD2] to-[#F9DCC0] ${className}`}
        >
          {/* Subtle architectural dot grid */}
          <svg viewBox="0 0 240 160" className="h-full w-full" role="img" aria-label="Snacks and namkeen packaging illustration">
            <defs>
              <linearGradient id="snk-pouch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E222B" />
                <stop offset="100%" stopColor="#161C23" />
              </linearGradient>
              <linearGradient id="snk-foil" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="snk-red" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF2438" />
                <stop offset="100%" stopColor="#B80012" />
              </linearGradient>
            </defs>

            {/* Warm sun halo */}
            <circle cx="132" cy="84" r="56" fill="#F59E0B" opacity="0.22" className="transition-transform duration-500 origin-[132px_84px] group-hover:scale-110" />
            <circle cx="132" cy="84" r="40" fill="none" stroke="#D97706" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.45" />

            {/* Background tilted pillow snack pack */}
            <g transform="rotate(-14 78 86)" className="transition-transform duration-500 group-hover:-translate-x-1">
              <rect x="44" y="42" width="56" height="84" rx="5" fill="#E30016" />
              <path d="M44 50 L100 50 M44 118 L100 118" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.5" />
              {/* Crimped edges */}
              <path d="M44 42 L48 37 L52 42 L56 37 L60 42 L64 37 L68 42 L72 37 L76 42 L80 37 L84 42 L88 37 L92 42 L96 37 L100 42" fill="#B80012" />
              <path d="M44 126 L48 131 L52 126 L56 131 L60 126 L64 131 L68 126 L72 131 L76 126 L80 131 L84 126 L88 131 L92 126 L96 131 L100 126" fill="#B80012" />
              <circle cx="72" cy="84" r="14" fill="#FDEBD2" opacity="0.9" />
              <path d="M62 84 Q72 72 82 84 Q72 96 62 84 Z" fill="#F59E0B" />
            </g>

            {/* Primary crisp stand-up snack pouch */}
            <g className="transition-transform duration-500 group-hover:-translate-y-1.5">
              {/* Soft ground shadow */}
              <ellipse cx="136" cy="138" rx="40" ry="6" fill="#78350F" opacity="0.16" />
              {/* Pouch body */}
              <path d="M98 34 L174 34 L182 128 Q182 136 172 136 L100 136 Q90 136 90 128 Z" fill="url(#snk-pouch)" />
              {/* Bold diagonal graphic print band */}
              <path d="M94 74 L178 58 L180 86 L92 102 Z" fill="url(#snk-red)" />
              <path d="M93 102 L180 86 L180.5 92 L92.5 108 Z" fill="#FBBF24" />
              {/* Zipper line & tear notch */}
              <line x1="99" y1="45" x2="173" y2="45" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.45" />
              <path d="M97 39 L101 41 L97 43" fill="#FFF4E6" />
              <path d="M175 39 L171 41 L175 43" fill="#FFF4E6" />
              {/* Glossy foil highlight */}
              <path d="M100 34 L126 34 L118 136 L96 136 Z" fill="url(#snk-foil)" />
              {/* Bottom gusset curve */}
              <path d="M98 132 Q136 122 174 132" fill="none" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.28" />
            </g>

            {/* Floating crisp chips & spice bursts */}
            <g className="transition-transform duration-700 group-hover:translate-x-1 group-hover:-translate-y-1">
              <path d="M196 58 Q210 50 214 66 Q199 72 196 58 Z" fill="#F59E0B" />
              <path d="M198 60 Q207 55 210 64" fill="none" stroke="#FEF3C7" strokeWidth="1.2" strokeLinecap="round" />
              <ellipse cx="198" cy="108" rx="9" ry="5" transform="rotate(-28 198 108)" fill="#D97706" />
              <circle cx="208" cy="84" r="3" fill="#E30016" />
              <circle cx="32" cy="54" r="3.5" fill="#D97706" opacity="0.8" />
              <circle cx="24" cy="96" r="2.2" fill="#E30016" opacity="0.7" />
              <path d="M190 36 L195 36 M192.5 33.5 L192.5 38.5" stroke="#B45309" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
            </g>
          </svg>
        </div>
      )

    case 'biscuits-and-bakery':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#FBF2E9] via-[#F5E4D3] to-[#EDD5BE] ${className}`}
        >
          <svg viewBox="0 0 240 160" className="h-full w-full" role="img" aria-label="Biscuits and bakery roll stock illustration">
            <defs>
              <linearGradient id="bky-roll" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E222B" />
                <stop offset="50%" stopColor="#161C23" />
                <stop offset="100%" stopColor="#262B36" />
              </linearGradient>
              <linearGradient id="bky-wrap" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E30016" />
                <stop offset="100%" stopColor="#B80012" />
              </linearGradient>
            </defs>

            {/* Decorative warm halo */}
            <circle cx="122" cy="82" r="54" fill="#B45309" opacity="0.12" className="transition-transform duration-500 origin-[122px_82px] group-hover:scale-110" />

            {/* Unrolling film ribbon from roll stock */}
            <g transform="translate(8, 2) scale(0.94)">
            <path
              d="M66 44 Q120 42 152 60 L204 60 L204 94 L142 94 Q108 92 66 84 Z"
              fill="#FFFFFF"
              opacity="0.72"
            />
            <path
              d="M68 62 Q115 62 146 74 L204 74"
              fill="none"
              stroke="#E30016"
              strokeWidth="4"
              opacity="0.85"
            />

            {/* Precision laminated roll stock reel */}
            <g className="transition-transform duration-500 group-hover:-translate-y-1">
              <ellipse cx="64" cy="126" rx="34" ry="6" fill="#78350F" opacity="0.14" />
              <rect x="44" y="42" width="44" height="72" fill="url(#bky-roll)" />
              <ellipse cx="44" cy="78" rx="18" ry="36" fill="#2A2F3B" />
              <ellipse cx="44" cy="78" rx="13" ry="26" fill="none" stroke="#9CA3AF" strokeWidth="1" opacity="0.55" />
              <ellipse cx="44" cy="78" rx="8" ry="16" fill="none" stroke="#9CA3AF" strokeWidth="1" opacity="0.45" />
              <ellipse cx="44" cy="78" rx="4.5" ry="9" fill="#D9DDE0" />
              {/* Banding accent on film reel */}
              <rect x="64" y="42" width="10" height="72" fill="#E30016" />
              <rect x="74" y="42" width="3" height="72" fill="#FBBF24" />
            </g>

            {/* Horizontal flow-wrap biscuit pack */}
            <g className="transition-transform duration-500 group-hover:translate-x-1">
              <ellipse cx="148" cy="132" rx="54" ry="6" fill="#78350F" opacity="0.16" />
              <rect x="100" y="92" width="96" height="34" rx="5" fill="url(#bky-wrap)" />
              {/* End fin crimps */}
              <path d="M94 94 L100 92 L100 126 L94 124 Z" fill="#8F1115" />
              <path d="M196 92 L202 94 L202 124 L196 126 Z" fill="#8F1115" />
              <line x1="97" y1="95" x2="97" y2="123" stroke="#FCA5A5" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.7" />
              <line x1="199" y1="95" x2="199" y2="123" stroke="#FCA5A5" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.7" />
              {/* Window pill showing neat biscuits */}
              <rect x="116" y="100" width="64" height="18" rx="9" fill="#FFF7ED" />
              <circle cx="132" cy="109" r="6" fill="#D97706" />
              <circle cx="148" cy="109" r="6" fill="#B45309" />
              <circle cx="164" cy="109" r="6" fill="#D97706" />
              <circle cx="130" cy="108" r="0.9" fill="#FEF3C7" />
              <circle cx="134" cy="110" r="0.9" fill="#FEF3C7" />
              <circle cx="148" cy="107" r="0.9" fill="#FEF3C7" />
            </g>

            {/* Stacked scalloped golden biscuits top right */}
            <g transform="translate(178 46)" className="transition-transform duration-700 group-hover:-translate-y-1">
              <circle cx="0" cy="0" r="18" fill="#D97706" />
              <circle cx="0" cy="0" r="14" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1" strokeDasharray="2 2.5" />
              <circle cx="-4" cy="-3" r="1.2" fill="#92400E" />
              <circle cx="4" cy="-3" r="1.2" fill="#92400E" />
              <circle cx="0" cy="3" r="1.2" fill="#92400E" />
              <circle cx="-5" cy="4" r="1" fill="#92400E" />
              <circle cx="5" cy="4" r="1" fill="#92400E" />
            </g>

            {/* Delicate wheat strokes */}
            <path d="M126 30 Q134 22 142 30 Q134 34 126 30 Z" fill="#B45309" opacity="0.55" />
            <path d="M140 24 Q148 16 156 24 Q148 28 140 24 Z" fill="#B45309" opacity="0.4" />
            </g>
          </svg>
        </div>
      )

    case 'food-and-beverage':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#ECF7F6] via-[#DAEFEA] to-[#C6E4DF] ${className}`}
        >
          <svg viewBox="0 0 240 160" className="h-full w-full" role="img" aria-label="Food and beverage zipper pouch illustration">
            <defs>
              <linearGradient id="fb-pouch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#124E51" />
                <stop offset="100%" stopColor="#0A2E31" />
              </linearGradient>
              <linearGradient id="fb-foil" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            <circle cx="120" cy="84" r="56" fill="#0D9488" opacity="0.16" className="transition-transform duration-500 origin-[120px_84px] group-hover:scale-110" />

            {/* Stylized aroma curls */}
            <g fill="none" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" className="transition-transform duration-700 group-hover:-translate-y-1.5">
              <path d="M106 28 Q101 20 107 14" />
              <path d="M120 26 Q115 17 121 11" />
              <path d="M134 28 Q129 20 135 14" />
            </g>

            {/* Primary reclosable zipper pouch */}
            <g className="transition-transform duration-500 group-hover:-translate-y-1">
              <ellipse cx="120" cy="140" rx="44" ry="6" fill="#0A2E31" opacity="0.18" />
              <path d="M80 38 L160 38 L168 130 Q168 138 158 138 L82 138 Q72 138 72 130 Z" fill="url(#fb-pouch)" />
              {/* Reclosable zipper rail highlight */}
              <rect x="79" y="48" width="82" height="5" rx="2.5" fill="#E30016" />
              <line x1="82" y1="50.5" x2="158" y2="50.5" stroke="#FFFFFF" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.85" />
              {/* Clean white geometric label card */}
              <rect x="88" y="66" width="64" height="52" rx="6" fill="#F5F4F1" />
              {/* Botanical leaf icon inside pack */}
              <path d="M120 106 Q103 94 108 77 Q126 78 120 106 Z" fill="#0F766E" />
              <path d="M120 106 Q137 94 132 77 Q114 78 120 106 Z" fill="#14B8A6" opacity="0.8" />
              <line x1="120" y1="81" x2="120" y2="108" stroke="#F5F4F1" strokeWidth="1.2" />
              <rect x="98" y="110" width="44" height="2.5" rx="1.2" fill="#E30016" />
              {/* Specular foil sheen */}
              <path d="M80 38 L112 38 L104 138 L78 138 Z" fill="url(#fb-foil)" />
              <path d="M80 133 Q120 124 160 133" fill="none" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.3" />
            </g>

            {/* Left botanical leaves */}
            <g className="transition-transform duration-700 group-hover:-translate-x-1">
              <path d="M40 116 Q28 96 48 82 Q58 102 40 116 Z" fill="#0F766E" opacity="0.75" />
              <path d="M44 114 Q42 98 48 85" fill="none" stroke="#ECF7F6" strokeWidth="1" />
              <circle cx="52" cy="58" r="3" fill="#E30016" opacity="0.8" />
            </g>

            {/* Right roasted coffee bean & spice dot accents */}
            <g transform="translate(192 92) rotate(22)" className="transition-transform duration-700 group-hover:translate-x-1">
              <ellipse cx="0" cy="0" rx="10" ry="14" fill="#451A03" />
              <path d="M0 -13 Q-4 0 0 13" fill="none" stroke="#DAEFEA" strokeWidth="1.4" />
            </g>
            <circle cx="188" cy="54" r="4" fill="#14B8A6" opacity="0.55" />
            <circle cx="198" cy="64" r="2.2" fill="#E30016" opacity="0.75" />
            <path d="M180 122 L202 122 A11 10 0 0 1 180 122 Z" fill="#0F766E" opacity="0.4" />
          </svg>
        </div>
      )

    case 'fmcg-products':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#F1F5FA] via-[#E4EBF4] to-[#D4DFED] ${className}`}
        >
          <svg viewBox="0 0 240 160" className="h-full w-full" role="img" aria-label="FMCG five-side-seal box pouch illustration">
            <defs>
              <linearGradient id="fmcg-front" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#161C23" />
              </linearGradient>
              <linearGradient id="fmcg-side" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E30016" />
                <stop offset="100%" stopColor="#B80012" />
              </linearGradient>
            </defs>

            {/* Subtle blueprint grid */}
            <g stroke="#64748B" strokeWidth="0.6" opacity="0.18">
              <line x1="0" y1="40" x2="240" y2="40" />
              <line x1="0" y1="80" x2="240" y2="80" />
              <line x1="0" y1="120" x2="240" y2="120" />
              <line x1="60" y1="0" x2="60" y2="160" />
              <line x1="120" y1="0" x2="120" y2="160" />
              <line x1="180" y1="0" x2="180" y2="160" />
            </g>

            {/* Background smaller refill SKU silhouette */}
            <g opacity="0.55" className="transition-transform duration-500 group-hover:translate-x-1">
              <rect x="150" y="54" width="44" height="76" rx="4" fill="#94A3B8" />
              <polygon points="194,54 206,62 206,124 194,130" fill="#64748B" />
              <rect x="158" y="72" width="28" height="10" rx="2" fill="#FFFFFF" opacity="0.7" />
            </g>

            {/* Primary 3D Five-Side-Seal Flat-Bottom Box Pouch */}
            <g className="transition-transform duration-500 group-hover:-translate-y-1">
              <ellipse cx="114" cy="140" rx="50" ry="6" fill="#0F172A" opacity="0.18" />
              {/* Front panel */}
              <polygon points="68,36 138,36 138,134 68,134" fill="url(#fmcg-front)" />
              {/* Right gusset panel (vibrant crimson!) */}
              <polygon points="138,36 164,46 164,126 138,134" fill="url(#fmcg-side)" />
              {/* Top seal flap */}
              <polygon points="68,36 138,36 144,28 74,28" fill="#334155" />
              {/* Minimalist modern geometric front panel artwork */}
              <rect x="68" y="96" width="70" height="38" fill="#FFFFFF" />
              <rect x="78" y="52" width="38" height="6" rx="3" fill="#E30016" />
              <rect x="78" y="64" width="24" height="4" rx="2" fill="#94A3B8" />
              <circle cx="103" cy="115" r="9" fill="#161C23" />
              <path d="M100 115 L102.5 117.5 L107 112" fill="none" stroke="#E30016" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              {/* Subtle vertical crease lines */}
              <line x1="72" y1="36" x2="72" y2="134" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.18" />
              <line x1="138" y1="36" x2="138" y2="134" stroke="#FFFFFF" strokeWidth="1" opacity="0.35" />
              {/* Fold highlight on crimson gusset */}
              <line x1="151" y1="41" x2="151" y2="130" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.25" />
            </g>

            {/* Clean sparkle / freshness geometry */}
            <g fill="#E30016" className="transition-transform duration-700 group-hover:rotate-12 origin-[44px_54px]">
              <path d="M44 44 L46.5 51.5 L54 54 L46.5 56.5 L44 64 L41.5 56.5 L34 54 L41.5 51.5 Z" />
            </g>
            <g fill="#2563EB" opacity="0.5">
              <path d="M196 32 L197.5 36.5 L202 38 L197.5 39.5 L196 44 L194.5 39.5 L190 38 L194.5 36.5 Z" />
            </g>
            <circle cx="46" cy="96" r="4" fill="#3B82F6" opacity="0.35" />
          </svg>
        </div>
      )

    case 'agriculture-and-food-products':
    default:
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#F3F7EE] via-[#E4EED8] to-[#D4E3C2] ${className}`}
        >
          <svg viewBox="0 0 240 160" className="h-full w-full" role="img" aria-label="Agriculture and grain packaging illustration">
            <defs>
              <linearGradient id="agri-pouch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3F6212" />
                <stop offset="100%" stopColor="#1A2E05" />
              </linearGradient>
              <linearGradient id="agri-kraft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#C8A27A" />
                <stop offset="100%" stopColor="#A67C52" />
              </linearGradient>
            </defs>

            {/* Layered contour field arcs */}
            <path d="M0 132 Q70 108 140 128 T240 120 L240 160 L0 160 Z" fill="#84CC16" opacity="0.18" />
            <path d="M0 144 Q80 124 160 140 T240 134 L240 160 L0 160 Z" fill="#4D7C0F" opacity="0.18" />

            <circle cx="120" cy="68" r="44" fill="#CA8A04" opacity="0.14" className="transition-transform duration-500 origin-[120px_68px] group-hover:scale-110" />

            {/* Left golden wheat stalk */}
            <g className="transition-transform duration-700 group-hover:-rotate-3 origin-[54px_142px]">
              <path d="M54 142 Q50 96 42 52" fill="none" stroke="#854D0E" strokeWidth="1.8" strokeLinecap="round" />
              {[
                [46, 66, -32],
                [40, 72, 24],
                [49, 82, -32],
                [42, 88, 24],
                [51, 98, -30],
                [45, 104, 24],
              ].map(([x, y, r], i) => (
                <ellipse key={i} cx={x} cy={y} rx="4" ry="8" transform={`rotate(${r} ${x} ${y})`} fill="#D97706" />
              ))}
            </g>

            {/* Right golden wheat stalk */}
            <g className="transition-transform duration-700 group-hover:rotate-3 origin-[186px_142px]">
              <path d="M186 142 Q190 96 198 52" fill="none" stroke="#854D0E" strokeWidth="1.8" strokeLinecap="round" />
              {[
                [194, 66, 32],
                [200, 72, -24],
                [191, 82, 32],
                [198, 88, -24],
                [189, 98, 30],
                [195, 104, -24],
              ].map(([x, y, r], i) => (
                <ellipse key={i} cx={x} cy={y} rx="4" ry="8" transform={`rotate(${r} ${x} ${y})`} fill="#EAB308" />
              ))}
            </g>

            {/* Center tall laminated staple / grain pouch */}
            <g className="transition-transform duration-500 group-hover:-translate-y-1">
              <ellipse cx="120" cy="139" rx="40" ry="5.5" fill="#1A2E05" opacity="0.2" />
              <rect x="84" y="34" width="72" height="102" rx="4" fill="url(#agri-kraft)" />
              {/* Top & bottom crimson/green seals */}
              <rect x="84" y="34" width="72" height="9" rx="2" fill="#E30016" />
              <rect x="84" y="128" width="72" height="8" rx="2" fill="url(#agri-pouch)" />
              {/* Rear fin-seal accent strip */}
              <line x1="120" y1="43" x2="120" y2="128" stroke="#78350F" strokeWidth="0.9" opacity="0.25" strokeDasharray="3 3" />
              {/* Clean central grain badge */}
              <rect x="94" y="58" width="52" height="54" rx="5" fill="#F5F4F1" />
              {/* Stylized grain drop */}
              <path d="M120 68 Q134 86 120 100 Q106 86 120 68 Z" fill="url(#agri-pouch)" />
              <path d="M120 73 L120 96" stroke="#D4E3C2" strokeWidth="1.2" strokeLinecap="round" />
              <rect x="104" y="104" width="32" height="2.5" rx="1.2" fill="#E30016" />
            </g>
          </svg>
        </div>
      )
  }
}
