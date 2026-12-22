// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "riviera_blue" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "riviera_blue",
  "theme": {
    "background": "linear-gradient(to bottom right, #5992b0, #005885, #003f60)",
    "baseColor": "#ffffff",
    "cardBg": "#fdfbf5",
    "textPrimary": "#005885",
    "textSecondary": "rgba(0, 0, 0, 0.82)",
    "accent": "#005885",
    "buttonBg": "#005885",
    "buttonText": "#fdfbf5",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Alex Brush\", \"The Nautigal\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#005885",
      "#33799d",
      "#669bb6",
      "#99bcce",
      "#ccdde7",
      "#f2b8b8",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/eb1a84c95cfc.webp",
      "className": "cdo:h-130 cdo:md:h-240 cdo:w-auto cdo:max-w-none cdo:bottom-[-55px] cdo:md:bottom-[-220px] cdo:right-[-85px] cdo:md:right-[-166px] cdo:opacity-35"
    }
  ],
  "sample": {
    "groom": "Gia Huy",
    "bride": "Bảo Ngọc",
    "date": "2027-01-19"
  }
};
export default config;
