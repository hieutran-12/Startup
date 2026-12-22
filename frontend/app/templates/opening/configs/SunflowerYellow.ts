// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "sunflower_yellow" (mapping probable). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "sunflower_yellow",
  "theme": {
    "background": "#d19a53",
    "cardBg": "rgba(254, 251, 244, 0.96)",
    "textPrimary": "#71702a",
    "textSecondary": "rgba(113, 112, 42, 0.72)",
    "accent": "#dc8203",
    "buttonBg": "#dc8203",
    "buttonText": "#fefbf4"
  },
  "fonts": {
    "couple": "\"EB Garamond\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Vujahday Script\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#dc8203",
      "#e3a81c",
      "#f5e3a8",
      "#7c8b5e"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/f0e8c52fdbd6.webp",
      "className": "cdo:w-[132px] cdo:md:w-[172px] cdo:-bottom-[-100px] cdo:md:bottom-[-41px] cdo:-left-[42px] cdo:-scale-x-100",
      "innerClassName": "cdo:w-full cdo:h-auto",
      "sway": {
        "origin": "top left",
        "amplitude": 2,
        "duration": 3,
        "tipAt": "top"
      }
    },
    {
      "src": "/templates/opening/img/f0e8c52fdbd6.webp",
      "className": "cdo:w-[126px] cdo:md:w-[172px] cdo:-bottom-[34px] cdo:-right-[38px]",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:-scale-x-100",
      "sway": {
        "origin": "bottom right",
        "amplitude": 2,
        "duration": 3.2,
        "delay": 0.6,
        "tipAt": "top"
      }
    }
  ],
  "sample": {
    "groom": "Hoàng Nam",
    "bride": "Thảo Vy",
    "date": "2027-02-20"
  }
};
export default config;
