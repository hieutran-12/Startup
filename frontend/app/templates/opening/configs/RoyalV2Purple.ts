// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "royal_v2_purple" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "royal_v2_purple",
  "theme": {
    "background": "linear-gradient(to bottom right, #240c30, #15081a)",
    "baseColor": "#ffffff",
    "cardBg": "linear-gradient(rgba(25,12,31,0.6), rgba(25,12,31,0.6)), url(\"/templates/opening/img/a3adb43f8c91.webp\") top left / 340px repeat, #190C1F",
    "textPrimary": "#ffffff",
    "textSecondary": "rgba(255, 255, 255, 0.72)",
    "accent": "#874f22",
    "buttonBg": "#B1804C",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"Great Vibes\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "sparkle",
    "colors": [
      "#c9a1e0",
      "#d3b0ff",
      "#ffffff",
      "#874f22"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/04bae04e3131.webp",
      "className": "cdo:w-[50%] cdo:max-w-[240px] cdo:md:max-w-[280px] cdo:top-[-7%] cdo:left-[-10%] cdo:-translate-x-[20%] cdo:-translate-y-[16%] cdo:opacity-95",
      "fly": true
    },
    {
      "src": "/templates/opening/img/09db9a38382a.webp",
      "className": "cdo:w-[52%] cdo:max-w-[260px] cdo:md:max-w-[300px] cdo:bottom-0 cdo:right-[-12%] cdo:translate-x-[18%] cdo:translate-y-[18%] cdo:opacity-95",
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
