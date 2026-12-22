// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "baroque_gold" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "baroque_gold",
  "theme": {
    "background": "linear-gradient(to bottom right, rgba(138,90,42,0.9), rgba(185,125,62,0.9), rgba(216,175,135,0.9)), url(\"/templates/opening/img/a3070a80a548.webp\") center / 1200px repeat",
    "baseColor": "#ffffff",
    "cardBg": "rgba(251, 248, 241, 0.98)",
    "textPrimary": "#B97D3E",
    "textSecondary": "rgba(141, 143, 88, 0.85)",
    "accent": "#B97D3E",
    "buttonBg": "#B97D3E",
    "buttonText": "#ffffff",
    "nameAutoFit": true
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Alex Brush\", \"The Nautigal\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#B97D3E",
      "#d8af87",
      "#e8d2b0",
      "#8D8F58",
      "#f3e9d6",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/241d6a0a21b4.webp",
      "className": "cdo:w-[42%] cdo:max-w-[220px] cdo:top-0 cdo:left-0 cdo:-translate-x-[28%] cdo:-translate-y-[28%] cdo:opacity-50 cdo:rotate-[8deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/241d6a0a21b4.webp",
      "className": "cdo:w-[42%] cdo:max-w-[220px] cdo:bottom-0 cdo:right-0 cdo:translate-x-[28%] cdo:translate-y-[28%] cdo:opacity-50 cdo:scale-x-[-1] cdo:rotate-[8deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-03-12"
  }
};
export default config;
