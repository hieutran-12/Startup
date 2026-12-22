// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "dragon_phoenix_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "dragon_phoenix_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #2a0404, #1a0202, #100101)",
    "baseColor": "#ffffff",
    "cardBg": "#680e0e",
    "textPrimary": "#e9ce9e",
    "textSecondary": "rgba(233, 206, 158, 0.8)",
    "accent": "#e9ce9e",
    "buttonBg": "#e9ce9e",
    "buttonText": "#360202"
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
      "#e9ce9e",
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
      "className": "cdo:w-[200px] cdo:md:w-[280px] cdo:-top-[10px] cdo:-left-[70px] cdo:md:-top-[20px] cdo:md:-left-[90px] cdo:opacity-20",
      "fly": true
    },
    {
      "src": "/templates/opening/img/6cbc8db31d05.webp",
      "className": "cdo:w-[200px] cdo:md:w-[280px] cdo:-bottom-[40px] cdo:-right-[70px] cdo:md:-bottom-[140px] cdo:md:-right-[90px] cdo:opacity-20",
      "fly": true
    },
    {
      "src": "/templates/opening/img/c266a3071e84.webp",
      "className": "cdo:w-[250px] cdo:md:w-[350px] cdo:top-1/2 cdo:left-1/2 cdo:-translate-x-1/2 cdo:-translate-y-1/2 cdo:opacity-20"
    }
  ],
  "sample": {
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-04-22"
  }
};
export default config;
