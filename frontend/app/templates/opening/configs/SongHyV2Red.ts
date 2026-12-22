// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "song_hy_v2_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "song_hy_v2_red",
  "theme": {
    "background": "#420000",
    "cardBg": "#8C0000",
    "textPrimary": "#ffe8a4",
    "textSecondary": "rgba(255, 249, 230, 0.85)",
    "accent": "#fdcb9c",
    "buttonBg": "#ffe8a4",
    "buttonText": "#8C0000"
  },
  "fonts": {
    "couple": "\"Carattere\", \"EB Garamond\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Ms Madi\", \"Carattere\", cursive"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#ffe8a4",
      "#fdcb9c",
      "#fff9e6",
      "#A50000"
    ]
  },
  "seal": {
    "kind": "image",
    "src": "/templates/opening/img/e5f56069fef0.webp",
    "className": "cdo:w-[52px] cdo:h-[52px] cdo:object-contain"
  },
  "images": [
    {
      "src": "/templates/opening/img/e5f56069fef0.webp",
      "className": "cdo:w-[220px] cdo:md:w-[300px] cdo:-top-[60px] cdo:-left-[156px] cdo:md:-bottom-[104px] cdo:md:-right-[143px] cdo:opacity-[0.15] cdo:-rotate-[-30deg] cdo:md:-rotate-[-30deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/e5f56069fef0.webp",
      "className": "cdo:w-[220px] cdo:md:w-[300px] cdo:-bottom-[60px] cdo:-right-[156px] cdo:md:-bottom-[104px] cdo:md:-right-[143px] cdo:opacity-[0.15] cdo:-rotate-[-30deg] cdo:md:-rotate-[-30deg]",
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
