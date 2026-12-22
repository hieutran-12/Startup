// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "saraya_gold" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "saraya_gold",
  "theme": {
    "background": "linear-gradient(to bottom right, #8a6330, #9e753c, #7a5628)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(249, 241, 230, 0.98)",
    "textPrimary": "#9e753c",
    "textSecondary": "rgba(109, 81, 42, 0.85)",
    "accent": "#9e753c",
    "buttonBg": "#9e753c",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"The Nautigal\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#e9d9b8",
      "#dcc79a",
      "#f9f1e6",
      "#cdb587"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/c567d7070b23.webp",
      "className": "cdo:w-[46%] cdo:max-w-[240px] cdo:md:max-w-[280px] cdo:top-0 cdo:right-0 cdo:translate-x-[12%] cdo:-translate-y-[12%] cdo:opacity-95",
      "fly": true
    },
    {
      "src": "/templates/opening/img/c567d7070b23.webp",
      "className": "cdo:w-[46%] cdo:max-w-[240px] cdo:md:max-w-[280px] cdo:top-0 cdo:left-0 cdo:-translate-x-[12%] cdo:-translate-y-[12%] cdo:-scale-x-100 cdo:opacity-95",
      "fly": true
    },
    {
      "src": "/templates/opening/img/01813cc63bce.webp",
      "className": "cdo:w-[92%] cdo:max-w-[420px] cdo:md:max-w-[480px] cdo:bottom-0 cdo:left-1/2 cdo:-translate-x-1/2 cdo:translate-y-[36%] cdo:opacity-95",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-01-10"
  }
};
export default config;
