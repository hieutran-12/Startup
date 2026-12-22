// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "papel_picado_orange" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "papel_picado_orange",
  "theme": {
    "background": "linear-gradient(to bottom right, #fdf2e1, #c34934)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(252, 236, 214, 0.97)",
    "textPrimary": "#c34934",
    "textSecondary": "rgba(61, 104, 95, 0.9)",
    "accent": "#3d685f",
    "buttonBg": "#c34934",
    "buttonText": "#ffedd6",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Carattere\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#c34934",
      "#3d685f",
      "#c95435",
      "#e0b784",
      "#ffedd6"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/2a2b2465acd6.webp",
      "className": "cdo:inset-0 cdo:h-full cdo:w-full cdo:object-cover"
    },
    {
      "src": "/templates/opening/img/8908f94ed5e1.webp",
      "className": "cdo:h-30 cdo:md:h-50 cdo:lg:h-50 cdo:w-auto cdo:max-w-none cdo:top-[-8%] cdo:md:top-[-11%] cdo:left-[-34px] cdo:md:left-[-62px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:opacity-12 cdo:-scale-x-100",
      "fly": true
    },
    {
      "src": "/templates/opening/img/5d26fa6e4d5b.webp",
      "className": "cdo:h-90 cdo:md:h-120 cdo:lg:h-120 cdo:w-auto cdo:max-w-none cdo:bottom-[-5%] cdo:right-[-54px] cdo:md:right-[-26px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:opacity-15 cdo:-scale-x-100",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Hoàng Nam",
    "bride": "Thảo Vy",
    "date": "2027-08-26"
  }
};
export default config;
