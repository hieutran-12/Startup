// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "florence_brown" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "florence_brown",
  "theme": {
    "background": "linear-gradient(to bottom right, #c9a888, #9c7355, #6d4e37)",
    "baseColor": "#ffffff",
    "cardBg": "#faf7f2",
    "textPrimary": "#9c7355",
    "textSecondary": "rgba(0, 0, 0, 0.82)",
    "accent": "#9c7355",
    "buttonBg": "#9c7355",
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
      "#9c7355",
      "#6d4e37",
      "#c9a888",
      "#e3d2c0",
      "#8ea97d",
      "#f1e7db",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/2bd4f58d41df.webp",
      "className": "cdo:h-100 cdo:md:h-200 cdo:w-auto cdo:max-w-none cdo:bottom-[-26px] cdo:md:bottom-[-280px] cdo:right-[-35px] cdo:md:right-[-70px] cdo:opacity-30"
    }
  ],
  "sample": {
    "groom": "Quốc Bảo",
    "bride": "Khánh Vy",
    "date": "2027-02-11"
  }
};
export default config;
