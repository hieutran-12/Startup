// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "silk_flora_brown" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "silk_flora_brown",
  "theme": {
    "background": "linear-gradient(to bottom right, #7a4d38, #996247, #7a4d38)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(250, 243, 232, 0.98)",
    "textPrimary": "#996247",
    "textSecondary": "rgba(153, 98, 71, 0.78)",
    "accent": "#996247",
    "buttonBg": "#996247",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"EB Garamond\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "petal",
    "colors": [
      "#e8d4c4",
      "#dcc4b0",
      "#faf3e8",
      "#f0e2d5"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/9cb37f68b005.webp",
      "className": "cdo:w-[64%] cdo:max-w-[300px] cdo:md:max-w-[360px] cdo:top-1/2 cdo:-translate-y-1/2 cdo:left-0 cdo:-translate-x-1/2 cdo:opacity-[0.15] cdo:scale-x-[-1] cdo:rotate-[30deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/e4ae8279e163.webp",
      "className": "cdo:w-[72%] cdo:max-w-[340px] cdo:md:max-w-[400px] cdo:top-1/2 cdo:-translate-y-1/2 cdo:right-0 cdo:translate-x-1/2 cdo:translate-y-[12px] cdo:opacity-[0.15] cdo:scale-x-[-1]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-03-12"
  }
};
export default config;
