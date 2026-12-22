// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "chateau_blue" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "chateau_blue",
  "theme": {
    "background": "linear-gradient(to bottom right, #0c2147, #123467, #1a4080)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 255, 255, 0.98)",
    "textPrimary": "#123467",
    "textSecondary": "rgba(18, 52, 103, 0.78)",
    "accent": "#123467",
    "buttonBg": "#123467",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Alex Brush\", \"The Nautigal\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#123467",
      "#3a5a8f",
      "#6f8cbf",
      "#a8bcd4",
      "#cfdcec",
      "#e6eef7",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/c0379277afbc.webp",
      "className": "cdo:w-[64%] cdo:max-w-[300px] cdo:md:max-w-[360px] cdo:top-1/2 cdo:-translate-y-1/2 cdo:left-0 cdo:-translate-x-[35%] cdo:opacity-[0.18] cdo:rotate-[15deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/c0379277afbc.webp",
      "className": "cdo:w-[64%] cdo:max-w-[300px] cdo:md:max-w-[360px] cdo:top-1/2 cdo:-translate-y-1/2 cdo:right-0 cdo:translate-x-[35%] cdo:opacity-[0.18] cdo:scale-x-[-1] cdo:rotate-[15deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Anh Tuấn",
    "bride": "Ngọc Lan",
    "date": "2027-03-21"
  }
};
export default config;
