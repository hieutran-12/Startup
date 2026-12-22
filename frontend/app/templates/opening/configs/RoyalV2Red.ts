// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "royal_v2_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "royal_v2_red",
  "theme": {
    "background": "linear-gradient(rgba(35, 0, 1, 0.98), rgba(35, 0, 1, 0.98))",
    "baseColor": "#ffffff",
    "cardBg": "linear-gradient(to bottom right, #3E0001, #570E0F75, #3E0001)",
    "textPrimary": "#e5e4d0",
    "textSecondary": "rgba(229, 228, 208, 0.72)",
    "accent": "#874f22",
    "buttonBg": "#e5e4d0",
    "buttonText": "#4A0B0C"
  },
  "fonts": {
    "couple": "\"EB Garamond\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "sparkle",
    "colors": [
      "#e5e4d0",
      "#c9a15a",
      "#ffffff",
      "#874f22"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/77707a54875c.webp",
      "className": "cdo:w-[52%] cdo:max-w-[260px] cdo:md:max-w-[300px] cdo:top-0 cdo:left-0 cdo:-translate-x-[23%] cdo:-translate-y-[20%] cdo:opacity-95",
      "above": true,
      "fly": true
    },
    {
      "src": "/templates/opening/img/843eeaf185d4.webp",
      "className": "cdo:w-[54%] cdo:max-w-[270px] cdo:md:max-w-[310px] cdo:bottom-0 cdo:right-0 cdo:translate-x-[20%] cdo:translate-y-[20%] cdo:opacity-95",
      "above": true,
      "fly": true
    }
  ],
  "sample": {
    "groom": "Gia Huy",
    "bride": "Bảo Ngọc",
    "date": "2027-07-25"
  }
};
export default config;
