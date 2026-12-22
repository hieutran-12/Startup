// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "double_phoenix_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "double_phoenix_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #710001, #5a0001, #450001)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 240, 231, 0.95)",
    "textPrimary": "#710001",
    "textSecondary": "rgba(113, 0, 1, 0.8)",
    "accent": "#710001",
    "buttonBg": "#710001",
    "buttonText": "#FFF0E7"
  },
  "fonts": {
    "couple": "\"Playfair Display\", \"Baskerville\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#710001",
      "#8B0000",
      "#A52A2A",
      "#FFF0E7"
    ]
  },
  "seal": {
    "kind": "mask"
  },
  "images": [
    {
      "src": "/templates/opening/img/f49b2efd66b4.webp",
      "className": "cdo:w-[120px] cdo:md:w-[220px] cdo:-top-[20px] cdo:-left-[20px] cdo:md:-top-[20px] cdo:md:-left-[50px] cdo:opacity-90 cdo:rotate-10",
      "fly": true
    },
    {
      "src": "/templates/opening/img/f49b2efd66b4.webp",
      "className": "cdo:w-[140px] cdo:md:w-[220px] cdo:-bottom-[120px] cdo:-right-[40px] cdo:md:-bottom-[110px] cdo:md:-right-[50px] cdo:opacity-90 cdo:-scale-x-100 cdo:rotate-5",
      "fly": true
    },
    {
      "src": "/templates/opening/img/88a21f9a4378.webp",
      "className": "cdo:w-[120px] cdo:md:w-[160px] cdo:-bottom-[20px] cdo:-left-[20px] cdo:md:-bottom-[30px] cdo:md:-left-[30px] cdo:opacity-60"
    },
    {
      "src": "/templates/opening/img/88a21f9a4378.webp",
      "className": "cdo:w-[100px] cdo:md:w-[140px] cdo:-top-[15px] cdo:-right-[15px] cdo:md:-top-[20px] cdo:md:-right-[20px] cdo:opacity-60 cdo:rotate-180"
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-09-18"
  }
};
export default config;
