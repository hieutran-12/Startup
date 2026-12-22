// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "santorini_blue" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "santorini_blue",
  "theme": {
    "background": "linear-gradient(to bottom right, #7fa6c8, #2d588c, #1b3a61)",
    "baseColor": "#ffffff",
    "cardBg": "#fefbf4",
    "textPrimary": "#2d588c",
    "textSecondary": "rgba(0, 0, 0, 0.82)",
    "accent": "#2d588c",
    "buttonBg": "#2d588c",
    "buttonText": "#fefbf4",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Alex Brush\", \"The Nautigal\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#2d588c",
      "#5b80ab",
      "#89a8c7",
      "#b7cfe3",
      "#e85d8a",
      "#f29ab8",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/3f1c305f2a1f.webp",
      "className": "cdo:h-160 cdo:md:h-300 cdo:w-auto cdo:max-w-none cdo:bottom-[-30%] cdo:md:bottom-[-280px] cdo:right-[-90px] cdo:md:right-[-170px] cdo:opacity-25"
    }
  ],
  "sample": {
    "groom": "Anh Tuấn",
    "bride": "Ngọc Lan",
    "date": "2027-09-27"
  }
};
export default config;
