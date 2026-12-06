import React from "react";

/**
 * Renders the 4 built-in studio graphic presets as crisp, scalable SVG art.
 */
export function PresetGraphic({ presetId, accentColor }) {
  if (presetId === "chai-club") {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
        <circle cx="60" cy="60" r="50" fill={accentColor || "#E63B2E"} opacity="0.14" />
        <circle cx="60" cy="60" r="42" fill="none" stroke={accentColor || "#E63B2E"} strokeWidth="2.5" strokeDasharray="5 3" />
        {/* Stylized Chai Kulhad / Cup */}
        <path d="M40 52 L80 52 L74 84 C73.5 87 71 89 68 89 L52 89 C49 89 46.5 87 46 84 Z" fill={accentColor || "#E63B2E"} />
        <path d="M79 58 C88 58 88 74 77 74" fill="none" stroke={accentColor || "#E63B2E"} strokeWidth="4" strokeLinecap="round" />
        <path d="M50 42 Q53 34 50 28 M60 40 Q63 31 60 24 M70 42 Q73 34 70 28" fill="none" stroke="#141311" strokeWidth="2.5" strokeLinecap="round" />
        <text x="60" y="73" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="Syne, sans-serif">
          CHAI
        </text>
      </svg>
    );
  }

  if (presetId === "retro-sun") {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
        <rect x="16" y="16" width="88" height="88" rx="14" fill="#141311" />
        <circle cx="60" cy="54" r="24" fill="#F59E0B" />
        <rect x="24" y="60" width="72" height="5" fill="#141311" />
        <rect x="24" y="68" width="72" height="4" fill="#E63B2E" />
        <rect x="24" y="75" width="72" height="3" fill="#1D4ED8" />
        <text x="60" y="94" textAnchor="middle" fill="#F7F3EC" fontSize="8" fontWeight="700" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
          GOLDEN HR
        </text>
      </svg>
    );
  }

  if (presetId === "studio-wave") {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
        <rect x="14" y="20" width="92" height="80" rx="8" fill="#1D4ED8" />
        <path d="M14 68 Q38 48 60 66 T106 62 L106 100 L14 100 Z" fill="#F7F3EC" />
        <circle cx="84" cy="38" r="9" fill="#F59E0B" />
        <text x="24" y="45" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Syne, sans-serif">
          INK
        </text>
        <text x="60" y="87" textAnchor="middle" fill="#141311" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          ATELIER 01
        </text>
      </svg>
    );
  }

  // polaroid-love
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
      <g transform="rotate(-4 60 60)">
        <rect x="22" y="14" width="76" height="92" rx="4" fill="#FFFFFF" stroke="#141311" strokeWidth="2" />
        <rect x="29" y="21" width="62" height="58" rx="2" fill="#F7F3EC" stroke="#E7E0D5" strokeWidth="1" />
        <circle cx="48" cy="44" r="10" fill="#E63B2E" opacity="0.85" />
        <circle cx="72" cy="44" r="10" fill="#1D4ED8" opacity="0.85" />
        <path d="M32 72 L52 54 L68 68 L80 58 L89 72 Z" fill="#141311" opacity="0.8" />
        <text x="60" y="95" textAnchor="middle" fill="#141311" fontSize="8.5" fontStyle="italic" fontFamily="Instrument Serif, serif">
          forever memory
        </text>
      </g>
    </svg>
  );
}

/**
 * Main layered SVG/CSS Product Mockup used in Hero, Catalog, Before/After, and Live Print Studio.
 */
export default function ProductMockup({
  type = "tshirt",
  colorHex = "#F5F0E6",
  presetId = "chai-club",
  uploadedImage = null,
  customText = "INKCRAFT",
  textColor = "#141311",
  textFont = "Syne",
  scale = 1,
  isBlank = false,
  className = "",
}) {
  const isDarkSurface =
    colorHex.toLowerCase() === "#1b1a18" ||
    colorHex.toLowerCase() === "#1c1b19" ||
    colorHex.toLowerCase() === "#2a2927" ||
    colorHex.toLowerCase() === "#181715" ||
    colorHex.toLowerCase() === "#141311" ||
    colorHex.toLowerCase() === "#3d2616";

  const resolvedTextColor =
    textColor === "auto" ? (isDarkSurface ? "#F7F3EC" : "#141311") : textColor;

  const renderArtwork = (sizeClass = "w-24 h-24") => {
    if (isBlank) return null;
    return (
      <div
        className="flex flex-col items-center justify-center pointer-events-none select-none transition-transform duration-200"
        style={{ transform: `scale(${scale})` }}
      >
        {uploadedImage ? (
          <div className={`${sizeClass} rounded-lg overflow-hidden border border-black/10 shadow-sm bg-white`}>
            <img src={uploadedImage} alt="Custom upload" className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className={sizeClass}>
            <PresetGraphic presetId={presetId} />
          </div>
        )}
        {customText && (
          <span
            className="mt-1.5 text-center leading-tight tracking-tight px-1.5 max-w-[140px] truncate font-bold"
            style={{
              color: resolvedTextColor,
              fontFamily:
                textFont === "Serif"
                  ? '"Instrument Serif", serif'
                  : textFont === "Mono"
                    ? '"JetBrains Mono", monospace'
                    : '"Syne", sans-serif',
              fontStyle: textFont === "Serif" ? "italic" : "normal",
              fontSize: type === "keychain" ? "9px" : "11px",
            }}
          >
            {customText}
          </span>
        )}
      </div>
    );
  };

  if (type === "tshirt") {
    return (
      <div className={`relative flex items-center justify-center w-full h-full ${className}`}>
        <svg viewBox="0 0 320 340" className="w-full h-full max-h-[340px] drop-shadow-[0_18px_28px_rgba(20,19,17,0.14)]">
          <defs>
            <linearGradient id="teeShade" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#000000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          {/* Oversized Drop-Shoulder Silhouette */}
          <path
            d="M114 32 C132 46 188 46 206 32 L252 46 L300 108 L266 138 L242 114 L242 306 C242 312 238 316 232 316 L88 316 C82 316 78 312 78 306 L78 114 L54 138 L20 108 L68 46 Z"
            fill={colorHex}
            stroke="#141311"
            strokeOpacity="0.16"
            strokeWidth="2"
          />
          {/* Shading */}
          <path
            d="M114 32 C132 46 188 46 206 32 L252 46 L300 108 L266 138 L242 114 L242 306 C242 312 238 316 232 316 L88 316 C82 316 78 312 78 306 L78 114 L54 138 L20 108 L68 46 Z"
            fill="url(#teeShade)"
          />
          {/* Collar Ribbing */}
          <path
            d="M114 32 C132 54 188 54 206 32 C188 44 132 44 114 32 Z"
            fill="#000000"
            opacity="0.12"
          />
          <path
            d="M112 33 C132 56 188 56 208 33"
            fill="none"
            stroke="#141311"
            strokeOpacity="0.22"
            strokeWidth="2.5"
          />
          {/* Subtle Shoulder Seams */}
          <path d="M78 114 L92 64 M242 114 L228 64" stroke="#141311" strokeOpacity="0.09" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Neck Tag */}
          <rect x="148" y="47" width="24" height="10" rx="2" fill="#141311" opacity="0.85" />
          <text x="160" y="54.5" textAnchor="middle" fill="#F7F3EC" fontSize="5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            INK
          </text>
        </svg>
        {/* Print Area Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pt-5">
          {renderArtwork("w-24 h-24 sm:w-28 sm:h-28")}
        </div>
      </div>
    );
  }

  if (type === "mug") {
    const isRimAccent =
      colorHex === "#E63B2E" || colorHex === "#1D4ED8" || colorHex === "#F59E0B";
    const bodyFill = isRimAccent ? "#FFFFFF" : colorHex;
    const rimFill = isRimAccent ? colorHex : isDarkSurface ? "#2E2C29" : "#F0EBE1";

    return (
      <div className={`relative flex items-center justify-center w-full h-full ${className}`}>
        <svg viewBox="0 0 320 300" className="w-full h-full max-h-[300px] drop-shadow-[0_18px_28px_rgba(20,19,17,0.14)]">
          <defs>
            <linearGradient id="mugCyl" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.12" />
              <stop offset="28%" stopColor="#ffffff" stopOpacity="0.25" />
              <stop offset="75%" stopColor="#000000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          {/* Mug Handle */}
          <path
            d="M214 96 C268 96 268 206 214 206"
            fill="none"
            stroke={isRimAccent ? rimFill : bodyFill}
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M214 96 C268 96 268 206 214 206"
            fill="none"
            stroke="#141311"
            strokeOpacity="0.15"
            strokeWidth="25"
            strokeLinecap="round"
          />
          <path
            d="M214 96 C268 96 268 206 214 206"
            fill="none"
            stroke={isRimAccent ? rimFill : bodyFill}
            strokeWidth="20"
            strokeLinecap="round"
          />
          {/* Mug Body */}
          <path
            d="M72 72 L216 72 L216 232 C216 248 184 258 144 258 C104 258 72 248 72 232 Z"
            fill={bodyFill}
            stroke="#141311"
            strokeOpacity="0.16"
            strokeWidth="2"
          />
          <path
            d="M72 72 L216 72 L216 232 C216 248 184 258 144 258 C104 258 72 248 72 232 Z"
            fill="url(#mugCyl)"
          />
          {/* Top Rim & Coffee Inside */}
          <ellipse cx="144" cy="72" rx="72" ry="16" fill={rimFill} stroke="#141311" strokeOpacity="0.16" strokeWidth="2" />
          <ellipse cx="144" cy="74" rx="60" ry="11" fill="#3B2314" />
          <ellipse cx="136" cy="73" rx="22" ry="4" fill="#6F4E37" opacity="0.55" />
        </svg>
        {/* Print Area Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pr-8 pt-6">
          {renderArtwork("w-20 h-20 sm:w-24 sm:h-24")}
        </div>
      </div>
    );
  }

  if (type === "keychain") {
    return (
      <div className={`relative flex items-center justify-center w-full h-full ${className}`}>
        <svg viewBox="0 0 280 320" className="w-full h-full max-h-[300px] drop-shadow-[0_16px_24px_rgba(20,19,17,0.14)]">
          {/* Metal Keyring & Clasp */}
          <circle cx="140" cy="44" r="22" fill="none" stroke="#8E8D8A" strokeWidth="6" />
          <circle cx="140" cy="44" r="18" fill="none" stroke="#D4D2CE" strokeWidth="2" />
          <rect x="133" y="64" width="14" height="22" rx="4" fill="#9CA3AF" stroke="#4B5563" strokeWidth="1.5" />
          <circle cx="140" cy="92" r="6" fill="#6B7280" />
          {/* Acrylic Slab */}
          <rect
            x="64"
            y="84"
            width="152"
            height="182"
            rx="26"
            fill={colorHex}
            fillOpacity="0.88"
            stroke="#141311"
            strokeOpacity="0.22"
            strokeWidth="2.5"
          />
          {/* Acrylic Bevel Highlight */}
          <rect
            x="70"
            y="90"
            width="140"
            height="170"
            rx="21"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          {/* Top Hole */}
          <circle cx="140" cy="106" r="7" fill="#F7F3EC" stroke="#141311" strokeOpacity="0.25" strokeWidth="1.5" />
        </svg>
        {/* Print Area Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pt-12">
          {renderArtwork("w-20 h-20 sm:w-24 sm:h-24")}
        </div>
      </div>
    );
  }

  if (type === "combo") {
    return (
      <div className={`relative flex items-center justify-center w-full h-full gap-2 ${className}`}>
        <div className="w-32 h-36 -rotate-6">
          <ProductMockup type="tshirt" colorHex="#F5F0E6" presetId={presetId} customText="TRIO" scale={0.75} />
        </div>
        <div className="w-24 h-28 translate-y-4 rotate-6 -ml-8">
          <ProductMockup type="mug" colorHex="#E63B2E" presetId="polaroid-love" customText="GIFT" scale={0.7} />
        </div>
      </div>
    );
  }

  // frame
  return (
    <div className={`relative flex items-center justify-center w-full h-full ${className}`}>
      <svg viewBox="0 0 280 320" className="w-full h-full max-h-[300px] drop-shadow-[0_20px_28px_rgba(20,19,17,0.16)]">
        {/* Outer Wooden Frame */}
        <rect
          x="36"
          y="26"
          width="208"
          height="268"
          rx="6"
          fill={colorHex}
          stroke="#141311"
          strokeOpacity="0.25"
          strokeWidth="2"
        />
        {/* Inner Bevel */}
        <rect x="54" y="44" width="172" height="232" rx="2" fill="#F7F3EC" stroke="#141311" strokeOpacity="0.18" strokeWidth="1.5" />
        {/* Archival Matboard */}
        <rect x="66" y="56" width="148" height="208" fill="#FFFFFF" stroke="#E7E0D5" strokeWidth="1" />
        {/* Corner Glare */}
        <path d="M66 56 L120 56 L66 130 Z" fill="#FFFFFF" opacity="0.35" />
      </svg>
      {/* Print Area Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        {renderArtwork("w-24 h-24 sm:w-28 sm:h-28")}
      </div>
    </div>
  );
}
