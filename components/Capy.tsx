/* Капі — маскот студии: капибара с мандаринкой на голове
   (у студии есть ростовая кукла-капибара). Рисунок собственный, плоский,
   в цветах бренда. mood меняет только мелочи — щёки и глаза. */
export default function Capy({
  size = 180,
  mood = 'happy',
  hat = false,
  winter = false,
  className,
}: {
  size?: number;
  mood?: 'happy' | 'wink';
  /** шляпа ведьмы вместо мандаринки — на Halloween */
  hat?: boolean;
  /** зимой: вязаная шапка с помпоном и шарф */
  winter?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 210"
      overflow="visible"
      width={size}
      height={(size * 210) / 200}
      role="img"
      aria-label="Капі, капібара студії TVORCHI"
    >
      <ellipse cx="100" cy="160" rx="82" ry="46" fill="#B9825A" />
      <ellipse cx="52" cy="62" rx="12" ry="9" fill="#9C6A45" />
      <ellipse cx="148" cy="62" rx="12" ry="9" fill="#9C6A45" />
      <rect x="38" y="52" width="124" height="108" rx="54" fill="#C9936A" />
      <rect x="62" y="104" width="76" height="48" rx="24" fill="#A9744E" />
      <ellipse cx="88" cy="120" rx="4" ry="3" fill="#3A2418" />
      <ellipse cx="112" cy="120" rx="4" ry="3" fill="#3A2418" />
      <g className="capy-eye"><circle cx="74" cy="92" r="6" fill="#2A1A10" /><circle cx="76" cy="90" r="2" fill="#FFFFFF" /></g>
      {mood === 'wink' ? (
        <path d="M119 92q7-6 14 0" fill="none" stroke="#2A1A10" strokeWidth="4" strokeLinecap="round" />
      ) : (
        <>
          <g className="capy-eye">
            <circle cx="126" cy="92" r="6" fill="#2A1A10" />
            <circle cx="128" cy="90" r="2" fill="#FFFFFF" />
          </g>
        </>
      )}
      <circle cx="58" cy="116" r="9" fill="#F7A6B8" opacity=".75" />
      <circle cx="142" cy="116" r="9" fill="#F7A6B8" opacity=".75" />
      <path d="M88 140q12 8 24 0" fill="none" stroke="#3A2418" strokeWidth="3" strokeLinecap="round" />
      {winter && (
        <g className="capy-scarf">
          <path d="M46 146 C 70 160, 130 160, 154 146 L 156 160 C 130 174, 70 174, 44 160 Z" fill="#2F7FD0" />
          <path d="M60 152 C 64 156, 68 158, 72 159 L 70 171 C 66 170, 62 168, 58 166 Z M92 160 h10 v13 h-10z M124 159 C 128 158, 132 156, 138 152 L 142 166 C 136 169, 132 170, 126 171 Z" fill="#FFFFFF" opacity=".9" />
          <path className="capy-scarf-tail" d="M128 160 L 150 162 L 146 196 L 132 194 Z" fill="#2F7FD0" />
          <path d="M131 186 h17 M130 192 h17" stroke="#F26F21" strokeWidth="3" />
        </g>
      )}
      {winter ? (
        <g className="capy-beanie">
          <path d="M44 66 C 44 26, 156 26, 156 66 Z" fill="#F26F21" />
          <path d="M70 34 C 72 46, 72 56, 70 66 M100 28 V 66 M130 34 C 128 46, 128 56, 130 66" stroke="#D85A12" strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="38" y="58" width="124" height="18" rx="9" fill="#2F7FD0" />
          <path d="M48 67 h8 M64 67 h8 M80 67 h8 M96 67 h8 M112 67 h8 M128 67 h8 M144 67 h8" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle className="capy-pom" cx="100" cy="22" r="15" fill="#FFFFFF" stroke="#DCEBFA" strokeWidth="3" />
        </g>
      ) : hat ? (
        <g className="capy-hat">
          <path d="M70 52 C 84 40, 92 22, 104 4 C 110 -2, 122 2, 126 10 C 118 8, 114 12, 116 22 C 118 34, 124 44, 132 52 Z" fill="#2B1A4F" />
          <path d="M80 44 C 94 40, 112 40, 126 44 L 129 50 C 112 46, 94 46, 77 50 Z" fill="#F26F21" />
          <path d="M106 26 l2.4 4.8 5.3.8-3.8 3.7.9 5.3-4.8-2.5-4.8 2.5.9-5.3-3.8-3.7 5.3-.8z" fill="#FBD668" />
          <ellipse cx="100" cy="54" rx="50" ry="8" fill="#3A2563" />
        </g>
      ) : (
        <g className="capy-fruit">
          <circle cx="100" cy="42" r="20" fill="#F26F21" />
          <path d="M100 24 C 108 12, 122 12, 124 18 C 116 24, 106 26, 100 24 Z" fill="#3DAA5C" />
        </g>
      )}
      <ellipse cx="74" cy="200" rx="16" ry="8" fill="#9C6A45" />
      <ellipse cx="126" cy="200" rx="16" ry="8" fill="#9C6A45" />
    </svg>
  );
}
