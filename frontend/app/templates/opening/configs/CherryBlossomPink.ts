// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "cherry_blossom_pink" (mapping probable). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "cherry_blossom_pink",
  "theme": {
    "background": "linear-gradient(to bottom right, #ba4a59, #ae4c51, #9e3c41)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 245, 247, 0.95)",
    "textPrimary": "#8a3a45",
    "textSecondary": "rgba(138, 58, 69, 0.8)",
    "accent": "#ba4a59",
    "buttonBg": "#ba4a59",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"EB Garamond\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "petal",
    "colors": [
      "#FFB6C1",
      "#FFC0CB",
      "#ffffff",
      "#FF69B4"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/c33a902b07b3.webp",
      "className": "cdo:w-full cdo:bottom-0 cdo:left-0 cdo:opacity-20"
    }
  ],
  "sample": {
    "groom": "Quốc Bảo",
    "bride": "Khánh Vy",
    "date": "2027-05-23"
  }
};
export default config;
