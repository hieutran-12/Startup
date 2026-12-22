// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "song_hy_green" (mapping probable). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "song_hy_green",
  "theme": {
    "background": "linear-gradient(to bottom right, #0a1f0e, #122418, #1F3A25)",
    "baseColor": "#ffffff",
    "cardBg": "#1F3A25",
    "textPrimary": "#e8f0e4",
    "textSecondary": "rgba(232, 240, 228, 0.85)",
    "accent": "#e8f0e4",
    "buttonBg": "#e8f0e4",
    "buttonText": "#1F3A25"
  },
  "fonts": {
    "couple": "\"Playfair Display\", \"Baskerville\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#a8e6a3",
      "#7bc47a",
      "#4CAF50",
      "#c8e6c9"
    ]
  },
  "seal": {
    "kind": "mask"
  },
  "images": [
    {
      "src": "/templates/opening/img/eb0dffe77909.webp",
      "className": "cdo:w-[220px] cdo:md:w-[300px] cdo:-top-[65px] cdo:-left-[124px] cdo:md:-top-[104px] cdo:md:-left-[130px] cdo:opacity-[0.15] cdo:rotate-[30deg] cdo:md:rotate-[30deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/eb0dffe77909.webp",
      "className": "cdo:w-[220px] cdo:md:w-[300px] cdo:-bottom-[39px] cdo:-right-[156px] cdo:md:-bottom-[104px] cdo:md:-right-[143px] cdo:opacity-[0.15] cdo:-rotate-[-30deg] cdo:md:-rotate-[-30deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Anh Tuấn",
    "bride": "Ngọc Lan",
    "date": "2027-06-15"
  }
};
export default config;
