// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "baroque_v2_darkgreen" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "baroque_v2_darkgreen",
  "theme": {
    "background": "radial-gradient(ellipse at top, #122a13 0%, #0a1a0b 55%, #050e06 100%)",
    "baseColor": "#ffffff",
    "cardBg": "linear-gradient(rgba(18,42,19,0.62), rgba(18,42,19,0.62)), url(\"/templates/opening/img/a48c966c89f1.webp\") 50% 0 / 100% auto repeat, #122a13",
    "textPrimary": "#ffdfaf",
    "textSecondary": "rgba(255, 239, 214, 0.85)",
    "accent": "#ffdfaf",
    "buttonBg": "#ffdfaf",
    "buttonText": "#511419",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"The Nautigal\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#ffdfaf",
      "#ffefd6",
      "#c39a5e",
      "#1f4a22"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/b6cff5ad29b5.webp",
      "className": "cdo:z-0 cdo:h-auto cdo:w-[140px] cdo:max-w-none cdo:opacity-90 cdo:md:w-[160px] cdo:-top-[20px] cdo:-left-[20px] cdo:md:-top-[20px] cdo:md:-left-[20px] cdo:-scale-x-100"
    },
    {
      "src": "/templates/opening/img/bdc40242ddd2.webp",
      "className": "cdo:z-0 cdo:h-auto cdo:w-[140px] cdo:max-w-none cdo:opacity-90 cdo:md:w-[160px] cdo:-bottom-[20px] cdo:-right-[20px] cdo:md:-bottom-[20px] cdo:md:-right-[10px] cdo:-scale-x-100"
    }
  ],
  "sample": {
    "groom": "Hoàng Nam",
    "bride": "Thảo Vy",
    "date": "2027-05-14"
  }
};
export default config;
