// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "minimalism_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "minimalism_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #7C151A, #5a0e12, #3d090d)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 255, 255, 0.95)",
    "textPrimary": "#7C151A",
    "textSecondary": "rgba(124, 21, 26, 0.8)",
    "accent": "#7C151A",
    "buttonBg": "#7C151A",
    "buttonText": "#FFFFFF"
  },
  "fonts": {
    "couple": "\"Playfair Display\", \"Baskerville\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "heart",
    "colors": [
      "#7C151A",
      "#9B1B21",
      "#B52028",
      "#FFFFFF"
    ]
  },
  "seal": {
    "kind": "mask"
  },
  "images": [
    {
      "src": "/templates/opening/img/8d19077d2084.png",
      "className": "cdo:w-[200px] cdo:md:w-[280px] cdo:top-[10px] cdo:-left-[20px] cdo:md:top-[10px] cdo:md:-left-[20px] cdo:opacity-80 cdo:rotate-[-25deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/8d19077d2084.png",
      "className": "cdo:w-[200px] cdo:md:w-[280px] cdo:bottom-[10px] cdo:-right-[20px] cdo:md:bottom-[10px] cdo:md:-right-[20px] cdo:opacity-80 cdo:rotate-[-25deg] cdo:-scale-x-100",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Quốc Bảo",
    "bride": "Khánh Vy",
    "date": "2027-05-23"
  }
};
export default config;
