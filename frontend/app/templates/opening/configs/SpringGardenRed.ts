// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "spring_garden_red" (mapping probable). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "spring_garden_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #fff5f5, #ffefef, #ffe8e8)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 255, 255, 0.95)",
    "textPrimary": "#D25F65",
    "textSecondary": "rgba(210, 95, 101, 0.7)",
    "accent": "#b54b51",
    "buttonBg": "#D25F65",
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
      "#FF6B6B",
      "#FFB6C1",
      "#FFC0CB",
      "#f5c4c8"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/81f98279d1dc.webp",
      "className": "cdo:w-[300px] cdo:md:w-[420px] cdo:-top-[40px] cdo:-right-[50px] cdo:md:-top-[60px] cdo:md:-right-[70px] cdo:opacity-60"
    },
    {
      "src": "/templates/opening/img/4a9b48eca7a8.webp",
      "className": "cdo:w-[300px] cdo:md:w-[420px] cdo:-bottom-[40px] cdo:-left-[50px] cdo:md:-bottom-[60px] cdo:md:-left-[70px] cdo:opacity-60"
    }
  ],
  "sample": {
    "groom": "Gia Huy",
    "bride": "Bảo Ngọc",
    "date": "2027-01-19"
  }
};
export default config;
