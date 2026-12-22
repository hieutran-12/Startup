// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "spring_garden_green" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "spring_garden_green",
  "theme": {
    "background": "linear-gradient(to bottom right, #f0f4ef, #e8ede6, #dfe5dd)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 255, 255, 0.95)",
    "textPrimary": "#5d6a57",
    "textSecondary": "rgba(93, 106, 87, 0.7)",
    "accent": "#697a62",
    "buttonBg": "#5d6a57",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"Pinyon Script\", \"Great Vibes\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "leaf",
    "colors": [
      "#5d6a57",
      "#697a62",
      "#8a9e82",
      "#bdcdc1"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/8573ad3d21cc.webp",
      "className": "cdo:w-[1200px] cdo:md:w-[1680px] cdo:-top-[100px] cdo:-right-[100px] cdo:md:-top-[140px] cdo:md:-right-[140px] cdo:opacity-70"
    },
    {
      "src": "/templates/opening/img/fdc781d27b69.webp",
      "className": "cdo:w-[1200px] cdo:md:w-[1680px] cdo:-bottom-[100px] cdo:-left-[100px] cdo:md:-bottom-[140px] cdo:md:-left-[140px] cdo:opacity-70 cdo:rotate-180"
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-09-18"
  }
};
export default config;
