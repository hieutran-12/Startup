// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "song_hy_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "song_hy_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #5a0000, #400000, #2a0000)",
    "baseColor": "#ffffff",
    "cardBg": "#800000",
    "textPrimary": "#ffeed2",
    "textSecondary": "rgba(255, 238, 210, 0.85)",
    "accent": "#ffeed2",
    "buttonBg": "#ffeed2",
    "buttonText": "#800000"
  },
  "fonts": {
    "couple": "\"Playfair Display\", \"Baskerville\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#FFD700",
      "#FFC107",
      "#FF6B6B",
      "#FFE066"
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
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-07-16"
  }
};
export default config;
