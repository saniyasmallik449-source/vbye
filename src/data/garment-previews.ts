import type { RailGarment } from "@/components/ui/product-rail-gallery";

export type StudioGarmentKind =
  | NonNullable<RailGarment["kind"]>
  | "dress"
  | "crop-top"
  | "baby-tee"
  | "fitted-top"
  | "coord"
  | "wide-jeans"
  | "cargo"
  | "skirt";

/**
 * Generates transparent 200x310 hanger-mounted SVG garment artwork for
 * studio-designed silhouettes used on both the Smart Hanger and catalog cards.
 */
export function createStudioGarmentPreviewSvg(
  kind: StudioGarmentKind,
  color: string,
  accent: string,
): string {
  const pathsByKind: Record<StudioGarmentKind, string> = {
    tee: `<path d="M80,34 C88,45 112,45 120,34 L156,45 L186,92 L168,110 L152,102 L153,236 C128,241 72,241 47,236 L48,102 L32,110 L14,92 L44,45 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/>`,
    "baby-tee": `<path d="M82,36 C90,46 110,46 118,36 L146,45 L168,78 L150,90 L138,83 L134,162 C116,166 84,166 66,162 L62,83 L50,90 L32,78 L54,45 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><path d="M81,37 C90,47 110,47 119,37" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><path d="M33,77 L51,89 M167,77 L149,89" fill="none" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>`,
    "crop-top": `<path d="M77,38 C87,52 113,52 123,38 L139,46 L148,100 L135,148 C118,142 104,136 100,144 C96,136 82,142 65,148 L52,100 L61,46 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><path d="M95,124 L105,124 L100,142 Z" fill="${accent}" opacity="0.65"/><path d="M98,140 L90,164 M102,140 L110,164" stroke="${accent}" stroke-width="1.8" stroke-linecap="round"/>`,
    "fitted-top": `<path d="M76,38 L83,60 L117,60 L124,38 L156,48 L175,186 L157,190 L145,94 L138,184 C118,188 82,188 62,184 L55,94 L43,190 L25,186 L44,48 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><path d="M83,60 L117,60" fill="none" stroke="${accent}" stroke-width="2" opacity="0.5"/>`,
    shirt: `<path d="M80,34 C88,40 112,40 120,34 L160,47 L179,204 L155,206 L163,232 C150,244 124,242 100,238 C76,242 50,244 37,232 L45,206 L21,204 L40,47 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><rect x="97" y="46" width="6" height="190" fill="${accent}" opacity="0.55"/>`,
    knit: `<path d="M80,34 C88,46 112,46 120,34 L158,46 L180,216 C174,221 164,222 156,219 L163,226 C140,231 60,231 37,226 L44,219 C36,222 26,221 20,216 L42,46 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><rect x="37" y="210" width="126" height="15" rx="2" fill="${accent}" opacity="0.45"/>`,
    hoodie: `<path d="M72,42 C64,26 68,12 86,8 L114,8 C132,12 136,26 128,42 L160,48 L182,218 C176,223 165,224 157,221 L165,228 C141,233 59,233 35,228 L43,221 C35,224 24,223 18,218 L40,48 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><path d="M62,150 L138,150 L150,196 L50,196 Z" fill="${accent}" opacity="0.3"/>`,
    jacket: `<path d="M80,34 C88,40 112,40 120,34 L162,48 L181,218 L166,230 L34,230 L19,218 L38,48 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><rect x="97" y="54" width="6" height="176" fill="${accent}" opacity="0.5"/>`,
    coat: `<path d="M80,34 C88,40 112,40 120,34 L164,50 L184,240 L174,294 L26,294 L16,240 L36,50 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><rect x="97" y="110" width="6" height="184" fill="${accent}" opacity="0.45"/>`,
    dress: `<path d="M74,36 C86,52 114,52 126,36 L142,48 L136,118 L166,288 C130,298 70,298 34,288 L64,118 L58,48 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><path d="M64,118 C82,124 118,124 136,118" fill="none" stroke="${accent}" stroke-width="2" opacity="0.65"/>`,
    coord: `<path d="M77,36 C86,48 114,48 123,36 L154,46 L166,134 L144,138 L142,92 L134,132 L66,132 L58,92 L56,138 L34,134 L46,46 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><path d="M63,144 L137,144 L152,286 L108,286 L100,194 L92,286 L48,286 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><rect x="63" y="144" width="74" height="10" fill="${accent}" opacity="0.45"/>`,
    "wide-jeans": `<path d="M58,48 L142,48 L162,288 L108,288 L100,140 L92,288 L38,288 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><rect x="58" y="48" width="84" height="14" fill="${accent}" opacity="0.5"/><line x1="100" y1="62" x2="100" y2="112" stroke="${accent}" stroke-width="1.6" opacity="0.65"/><path d="M60,72 Q76,84 82,66 M140,72 Q124,84 118,66" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.6"/>`,
    cargo: `<path d="M56,48 L144,48 L160,286 L108,286 L100,142 L92,286 L40,286 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><rect x="56" y="48" width="88" height="14" fill="${accent}" opacity="0.55"/><rect x="43" y="140" width="22" height="36" rx="2" fill="${accent}" opacity="0.55"/><rect x="135" y="140" width="22" height="36" rx="2" fill="${accent}" opacity="0.55"/><path d="M44,282 L88,282 M112,282 L156,282" stroke="${accent}" stroke-width="3" opacity="0.65"/>`,
    skirt: `<path d="M62,50 L138,50 L164,196 C126,204 74,204 36,196 Z" fill="${color}" stroke="#00000022" stroke-width="1.2"/><rect x="62" y="50" width="76" height="14" fill="${accent}" opacity="0.6"/><path d="M80,66 L68,198 M100,66 L100,200 M120,66 L132,198" stroke="${accent}" stroke-width="1.4" opacity="0.45"/>`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 310"><path d="M100,34 L100,8 C100,3 105,2 106,6" fill="none" stroke="#6b6862" stroke-width="2.4" stroke-linecap="round"/><path d="M46,50 Q100,26 154,50" fill="none" stroke="#8a5a36" stroke-width="7.5" stroke-linecap="round"/>${pathsByKind[kind]}<path d="M74,39 Q100,28 126,39" fill="none" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
