// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "glass_garden_pink" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "glass_garden_pink",
  "theme": {
    "background": "#ffffff url(\"/templates/opening/img/85e2ea759563.webp\") center / 180% auto repeat",
    "baseColor": "#ffffff",
    "glass": {
      "blur": "blur(8px) saturate(1.05)",
      "tint": "rgba(255, 255, 255, 0.12)"
    },
    "cardBg": "rgba(255, 255, 255, 0.3)",
    "cardBackdrop": "blur(6px) saturate(1.08)",
    "textPrimary": "#CB5D6C",
    "textSecondary": "rgba(147, 56, 69, 0.8)",
    "accent": "#CB5D6C",
    "buttonBg": "#CB5D6C",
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
      "#f5d6dc",
      "#eab8c2",
      "#ffffff",
      "#f7e3e8"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/a681692b49d7.webp",
      "className": "cdo:h-36 cdo:md:h-40 cdo:lg:h-40 cdo:w-auto cdo:max-w-none cdo:top-[-5%] cdo:left-[-14px] cdo:md:left-[-6px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:opacity-90 cdo:rotate-[2deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/a681692b49d7.webp",
      "className": "cdo:h-36 cdo:md:h-40 cdo:lg:h-40 cdo:w-auto cdo:max-w-none cdo:bottom-[-5%] cdo:right-[-14px] cdo:md:right-[-6px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:-scale-x-100 cdo:opacity-90 cdo:rotate-[85deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-07-16"
  }
};
export default config;
