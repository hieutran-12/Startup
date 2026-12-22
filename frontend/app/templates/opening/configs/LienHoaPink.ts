// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "lien_hoa_pink" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "lien_hoa_pink",
  "theme": {
    "background": "linear-gradient(to bottom right, #c9768e, #d07d95, #e9b4c4)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(254, 254, 254, 0.98)",
    "textPrimary": "#c9768e",
    "textSecondary": "rgba(208, 125, 149, 0.85)",
    "accent": "#c9768e",
    "buttonBg": "#c9768e",
    "buttonText": "#ffffff",
    "nameAutoFit": true
  },
  "fonts": {
    "couple": "\"Beau Rivage\", \"The Nautigal\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Beau Rivage\", \"The Nautigal\", cursive"
  },
  "particles": {
    "type": "petal",
    "colors": [
      "#c9768e",
      "#d07d95",
      "#e9b4c4",
      "#f3d5df",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/715084e5f82d.webp",
      "className": "cdo:w-[64%] cdo:top-0 cdo:left-[-50px] cdo:md:left-[-100px] cdo:-translate-x-[28%] cdo:-translate-y-[26%] cdo:opacity-90 cdo:-scale-x-100 cdo:rotate-[23deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/715084e5f82d.webp",
      "className": "cdo:w-[64%] cdo:bottom-0 cdo:right-[-50px] cdo:md:right-[-100px] cdo:translate-x-[28%] cdo:translate-y-[26%] cdo:opacity-90 cdo:rotate-[-23deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-06-24"
  }
};
export default config;
