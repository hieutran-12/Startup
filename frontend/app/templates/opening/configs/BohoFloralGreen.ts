// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "boho_floral_green" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "boho_floral_green",
  "theme": {
    "background": "linear-gradient(to bottom right, #1a3005, #0f2003, #081500)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 250, 247, 0.95)",
    "textPrimary": "#30530F",
    "textSecondary": "rgba(48, 83, 15, 0.7)",
    "accent": "#6B8040",
    "buttonBg": "#30530F",
    "buttonText": "#FFFAF7"
  },
  "fonts": {
    "couple": "\"Playfair Display\", \"Baskerville\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "leaf",
    "colors": [
      "#8bc34a",
      "#6B8040",
      "#a5c862",
      "#c8dfa0"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/c0bea4ba3237.webp",
      "className": "cdo:w-[300px] cdo:md:w-[300px] cdo:-top-[40px] cdo:left-[-50%] cdo:md:-top-[50px] cdo:md:left-[-20%] cdo:opacity-40",
      "fly": true
    },
    {
      "src": "/templates/opening/img/c0bea4ba3237.webp",
      "className": "cdo:w-[300px] cdo:md:w-[300px] cdo:bottom-[-10%] cdo:right-[-50%] cdo:md:-bottom-[60px] cdo:md:-right-[20%] cdo:opacity-30 cdo:rotate-[160deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-01-24"
  }
};
export default config;
