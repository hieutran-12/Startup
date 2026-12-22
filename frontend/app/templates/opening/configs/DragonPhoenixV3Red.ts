// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "dragon_phoenix_v3_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "dragon_phoenix_v3_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #710001, #5a0001, #450001)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 190, 137, 0.1)",
    "textPrimary": "#FFBE89",
    "textSecondary": "rgba(255, 190, 137, 0.8)",
    "accent": "#FFBE89",
    "buttonBg": "#FFBE89",
    "buttonText": "#710001"
  },
  "fonts": {
    "couple": "\"EB Garamond\", \"Baskerville\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#FFBE89",
      "#FFD4A8",
      "#FF9B4A",
      "#710001"
    ]
  },
  "seal": {
    "kind": "image",
    "src": "/templates/opening/img/a66d4eefa0b4.webp",
    "className": "cdo:w-[52px] cdo:h-[52px] cdo:object-contain"
  },
  "images": [
    {
      "src": "/templates/opening/img/0d484942a9d1.webp",
      "className": "cdo:w-[230px] cdo:md:w-[320px] cdo:top-[10px] cdo:-left-[20px] cdo:md:top-[0px] cdo:md:-left-[30px] cdo:opacity-55 cdo:rotate-[20deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/57220913864d.webp",
      "className": "cdo:w-[230px] cdo:md:w-[320px] cdo:bottom-[10px] cdo:-right-[20px] cdo:md:bottom-[0px] cdo:md:-right-[30px] cdo:opacity-55 cdo:-rotate-[20deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-06-24"
  }
};
export default config;
