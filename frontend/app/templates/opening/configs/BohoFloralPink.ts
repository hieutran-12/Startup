// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "boho_floral_pink" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "boho_floral_pink",
  "theme": {
    "background": "linear-gradient(to bottom right, #6b2d3a, #4a1f28, #2e1219)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 250, 247, 0.95)",
    "textPrimary": "#9D6D63",
    "textSecondary": "rgba(157, 109, 99, 0.7)",
    "accent": "#C4897F",
    "buttonBg": "#9D6D63",
    "buttonText": "#FFFAF7"
  },
  "fonts": {
    "couple": "\"Playfair Display\", \"Baskerville\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "petal",
    "colors": [
      "#F5C6C9",
      "#BAB4C7",
      "#e8a8a0",
      "#d4b8b4"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/03fa37dedc52.webp",
      "className": "cdo:w-[360px] cdo:md:w-[450px] cdo:lg:w-[520px] cdo:-top-[50px] cdo:md:-top-[65px] cdo:lg:-top-[80px] cdo:left-[calc(-30%+60px)] cdo:md:left-[calc(-30%+75px)] cdo:lg:left-[calc(-30%+90px)] cdo:opacity-40",
      "fly": true
    },
    {
      "src": "/templates/opening/img/49b00709bf59.webp",
      "className": "cdo:w-[130px] cdo:md:w-[180px] cdo:-bottom-[40px] cdo:-right-[35px] cdo:md:-bottom-[50px] cdo:md:-right-[45px] cdo:opacity-30 cdo:rotate-[150deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-09-18"
  }
};
export default config;
