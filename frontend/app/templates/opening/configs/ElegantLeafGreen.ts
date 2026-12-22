// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "elegant_leaf_green" (mapping probable). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "elegant_leaf_green",
  "theme": {
    "background": "linear-gradient(to bottom right, #23381E, #1f3219, #1a2b15)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 255, 255, 0.95)",
    "textPrimary": "#4E6439",
    "textSecondary": "rgba(78, 100, 57, 0.7)",
    "accent": "#4E6439",
    "buttonBg": "#4E6439",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"EB Garamond\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "leaf",
    "colors": [
      "#90EE90",
      "#98FB98",
      "#4E6439",
      "#bdcdc1"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/896b0b127fe2.webp",
      "className": "cdo:w-[180px] cdo:md:w-[250px] cdo:-top-[30px] cdo:-right-[40px] cdo:md:-top-[40px] cdo:md:-right-[60px]",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:opacity-40 cdo:rotate-[30deg]",
      "sway": {
        "origin": "top right",
        "amplitude": 3,
        "duration": 4,
        "tipAt": "bottom"
      }
    },
    {
      "src": "/templates/opening/img/03d4ccb839d6.webp",
      "className": "cdo:w-[180px] cdo:md:w-[250px] cdo:-bottom-[30px] cdo:-left-[40px] cdo:md:-bottom-[40px] cdo:md:-left-[50px]",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:opacity-40 cdo:rotate-180",
      "sway": {
        "origin": "bottom left",
        "amplitude": 3,
        "duration": 5,
        "delay": 0.7,
        "tipAt": "bottom"
      }
    }
  ],
  "sample": {
    "groom": "Anh Tuấn",
    "bride": "Ngọc Lan",
    "date": "2027-09-27"
  }
};
export default config;
