// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "dragon_phoenix_black" (mapping probable). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "dragon_phoenix_black",
  "theme": {
    "background": "linear-gradient(to bottom right, #030303, #010101, #000000)",
    "baseColor": "#ffffff",
    "cardBg": "#0a0a0a",
    "textPrimary": "#FFC662",
    "textSecondary": "rgba(255, 198, 98, 0.8)",
    "accent": "#FFC662",
    "buttonBg": "#FFC662",
    "buttonText": "#020202"
  },
  "fonts": {
    "couple": "\"Pinyon Script\", \"Great Vibes\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#FFD700",
      "#FFC662",
      "#CD853F",
      "#FFC107"
    ]
  },
  "seal": {
    "kind": "mask"
  },
  "images": [
    {
      "src": "/templates/opening/img/97450be414b2.webp",
      "className": "cdo:w-[200px] cdo:md:w-[280px] cdo:-top-[10px] cdo:-left-[70px] cdo:md:-top-[20px] cdo:md:-left-[90px] cdo:opacity-30",
      "fly": true
    },
    {
      "src": "/templates/opening/img/6cbc8db31d05.webp",
      "className": "cdo:w-[200px] cdo:md:w-[280px] cdo:-bottom-[40px] cdo:-right-[70px] cdo:md:-bottom-[140px] cdo:md:-right-[90px] cdo:opacity-30",
      "fly": true
    },
    {
      "src": "/templates/opening/img/c266a3071e84.webp",
      "className": "cdo:w-[250px] cdo:md:w-[350px] cdo:top-1/2 cdo:left-1/2 cdo:-translate-x-1/2 cdo:-translate-y-1/2 cdo:opacity-30"
    }
  ],
  "sample": {
    "groom": "Gia Huy",
    "bride": "Bảo Ngọc",
    "date": "2027-01-19"
  }
};
export default config;
