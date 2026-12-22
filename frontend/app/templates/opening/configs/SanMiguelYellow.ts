// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "san_miguel_yellow" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "san_miguel_yellow",
  "theme": {
    "background": "linear-gradient(to bottom right, #76b45c, #426f38, #174a27)",
    "baseColor": "#ffffff",
    "cardBg": "#fefbf4",
    "textPrimary": "#426f38",
    "textSecondary": "rgba(0, 13, 41, 0.82)",
    "accent": "#426f38",
    "buttonBg": "#426f38",
    "buttonText": "#fefbf4",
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
      "#426f38",
      "#174a27",
      "#e8699b",
      "#f2a0c0",
      "#f7c6d9",
      "#f3dfc3",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/ae3f078f9896.webp",
      "className": "cdo:h-120 cdo:md:h-200 cdo:w-auto cdo:max-w-none cdo:bottom-[-44px] cdo:md:bottom-[-100px] cdo:left-[-105px] cdo:md:left-[-135px] cdo:opacity-25"
    }
  ],
  "sample": {
    "groom": "Hoàng Nam",
    "bride": "Thảo Vy",
    "date": "2027-08-26"
  }
};
export default config;
