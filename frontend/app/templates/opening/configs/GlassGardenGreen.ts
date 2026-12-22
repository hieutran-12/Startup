// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "glass_garden_green" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "glass_garden_green",
  "theme": {
    "background": "#eef3e8 url(\"/templates/opening/img/4a27e631259d.webp\") center / 180% auto repeat",
    "baseColor": "#ffffff",
    "glass": {
      "blur": "blur(8px) saturate(1.05)",
      "tint": "rgba(255, 255, 255, 0.12)"
    },
    "cardBg": "rgba(255, 255, 255, 0.3)",
    "cardBackdrop": "blur(6px) saturate(1.08)",
    "textPrimary": "#47613e",
    "textSecondary": "rgba(53, 69, 47, 0.8)",
    "accent": "#47613e",
    "buttonBg": "#47613e",
    "buttonText": "#ffffff",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#dbe6d0",
      "#c4d4b3",
      "#ffffff",
      "#e7eede"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/27a87f21b3d0.webp",
      "className": "cdo:h-40 cdo:md:h-50 cdo:lg:h-50 cdo:w-auto cdo:max-w-none cdo:top-[-5%] cdo:md:top-[-7%] cdo:left-[-7%] cdo:md:left-[-20px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:-scale-x-100 cdo:opacity-90 cdo:rotate-[5deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/27a87f21b3d0.webp",
      "className": "cdo:h-40 cdo:md:h-50 cdo:lg:h-50 cdo:w-auto cdo:max-w-none cdo:bottom-[-7%] cdo:md:bottom-[-10%] cdo:right-[-5%] cdo:md:right-[-10px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:scale-x-100 cdo:opacity-90 cdo:rotate-[80deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Hoàng Nam",
    "bride": "Thảo Vy",
    "date": "2027-05-14"
  }
};
export default config;
