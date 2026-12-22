// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "glass_garden_light_green" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "glass_garden_light_green",
  "theme": {
    "background": "#ffffff url(\"/templates/opening/img/98c6e1063aa6.webp\") center / 200% auto repeat",
    "baseColor": "#ffffff",
    "glass": {
      "blur": "blur(7px) saturate(1.05)",
      "tint": "rgba(255, 255, 255, 0.14)"
    },
    "cardBg": "rgba(255, 255, 255, 0.3)",
    "cardBackdrop": "blur(6px) saturate(1.08)",
    "textPrimary": "#7a8635",
    "textSecondary": "rgba(51, 60, 0, 0.8)",
    "accent": "#7a8635",
    "buttonBg": "#7a8635",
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
      "#e3e9d2",
      "#c9d6a8",
      "#ffffff",
      "#eef1e2"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/04d1bfce8261.webp",
      "className": "cdo:h-36 cdo:md:h-40 cdo:lg:h-40 cdo:w-auto cdo:max-w-none cdo:top-[-5%] cdo:left-[-14px] cdo:md:left-[-6px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:opacity-90 cdo:rotate-[2deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/04d1bfce8261.webp",
      "className": "cdo:h-36 cdo:md:h-40 cdo:lg:h-40 cdo:w-auto cdo:max-w-none cdo:bottom-[-5%] cdo:right-[-14px] cdo:md:right-[-6px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:-scale-x-100 cdo:opacity-90 cdo:rotate-[85deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Anh Tuấn",
    "bride": "Ngọc Lan",
    "date": "2027-06-15"
  }
};
export default config;
