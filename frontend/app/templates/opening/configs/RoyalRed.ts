// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "royal_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "royal_red",
  "theme": {
    "background": "linear-gradient(rgba(40, 0, 1, 0.98), rgba(40, 0, 1, 0.98))",
    "baseColor": "#ffffff",
    "cardBg": "linear-gradient(to bottom right, #3E0001, #7A0003, #3E0001)",
    "textPrimary": "#E1BC7C",
    "textSecondary": "rgba(225, 188, 124, 0.75)",
    "accent": "#E1BC7C",
    "buttonBg": "#E1BC7C",
    "buttonText": "#3E0001"
  },
  "fonts": {
    "couple": "\"EB Garamond\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "sparkle",
    "colors": [
      "#E1BC7C",
      "#d4a85c",
      "#ffffff",
      "#f5e6c8"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/eb23c4fe47f6.webp",
      "className": "cdo:w-[80%] cdo:top-0 cdo:left-1/2 cdo:-translate-x-1/2 cdo:-translate-y-1/2 cdo:opacity-20",
      "fly": true
    },
    {
      "src": "/templates/opening/img/eb23c4fe47f6.webp",
      "className": "cdo:w-[80%] cdo:bottom-0 cdo:left-1/2 cdo:-translate-x-1/2 cdo:translate-y-1/2 cdo:opacity-20 cdo:-scale-y-100",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-04-22"
  }
};
export default config;
