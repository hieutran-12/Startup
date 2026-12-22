// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "glass_garden_blue" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "glass_garden_blue",
  "theme": {
    "background": "#3d6cae url(\"/templates/opening/img/95532bb0d1ff.webp\") center / 180% auto repeat",
    "baseColor": "#ffffff",
    "glass": {
      "blur": "blur(8px) saturate(1.05)",
      "tint": "rgba(255, 255, 255, 0.12)"
    },
    "cardBg": "rgba(255, 255, 255, 0.22)",
    "cardBackdrop": "blur(6px) saturate(1.08)",
    "textPrimary": "#ffffff",
    "textSecondary": "#ffffff",
    "accent": "#ffffff",
    "buttonBg": "#ffffff",
    "buttonText": "#032769",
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
      "#cfe2ff",
      "#a9c8f5",
      "#ffffff",
      "#e3eeff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/19c5eef26e99.webp",
      "className": "cdo:h-36 cdo:md:h-32 cdo:lg:h-36 cdo:w-auto cdo:max-w-none cdo:top-[-5%] cdo:left-[-14px] cdo:md:left-[-26px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:opacity-95 cdo:rotate-[25deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/19c5eef26e99.webp",
      "className": "cdo:h-36 cdo:md:h-32 cdo:lg:h-36 cdo:w-auto cdo:max-w-none cdo:bottom-[-5%] cdo:right-[-14px] cdo:md:right-[-26px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:-scale-x-100 cdo:opacity-95 cdo:-rotate-[25deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Gia Huy",
    "bride": "Bảo Ngọc",
    "date": "2027-04-13"
  }
};
export default config;
