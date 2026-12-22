// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "chateau_green" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "chateau_green",
  "theme": {
    "background": "linear-gradient(to bottom right, #1e3a17, #3a5a2c, #5a8040)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 255, 255, 0.98)",
    "textPrimary": "#3a5a2c",
    "textSecondary": "rgba(58, 90, 44, 0.78)",
    "accent": "#3a5a2c",
    "buttonBg": "#3a5a2c",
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
      "#3a5a2c",
      "#5a8040",
      "#7da55c",
      "#aac98a",
      "#cfe0b8",
      "#e8f0dc",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/e5398620f9ba.webp",
      "className": "cdo:w-[74%] cdo:max-w-[300px] cdo:md:max-w-[360px] cdo:top-1/2 cdo:-translate-y-1/2 cdo:left-0 cdo:-translate-x-[35%] cdo:opacity-20 cdo:rotate-[20deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/541d4479b4f0.webp",
      "className": "cdo:w-[74%] cdo:max-w-[300px] cdo:md:max-w-[360px] cdo:top-1/2 cdo:-translate-y-1/2 cdo:right-0 cdo:translate-x-[35%] cdo:opacity-20 cdo:scale-x-[-1] cdo:rotate-[5deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-04-22"
  }
};
export default config;
