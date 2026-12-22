// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "calla_lily_white" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "calla_lily_white",
  "theme": {
    "background": "linear-gradient(to bottom right, #fbfaf6, #5c5f3e)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(252, 251, 246, 0.97)",
    "textPrimary": "#5c5f3e",
    "textSecondary": "rgba(167, 133, 85, 0.95)",
    "accent": "#a78555",
    "buttonBg": "#5c5f3e",
    "buttonText": "#ffffff",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Beau Rivage\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#ffffff",
      "#e3e6d4",
      "#a78555",
      "#6c7e54"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/fcff7a137909.webp",
      "className": "cdo:inset-0 cdo:h-full cdo:w-full cdo:object-cover cdo:opacity-40"
    },
    {
      "src": "/templates/opening/img/ae4d832ada83.webp",
      "className": "cdo:h-85 cdo:md:h-85 cdo:lg:h-90 cdo:w-auto cdo:max-w-none cdo:top-[-15%] cdo:left-[-110px] cdo:md:left-[-90px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:opacity-30 cdo:rotate-[30deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/ae4d832ada83.webp",
      "className": "cdo:h-85 cdo:md:h-85 cdo:lg:h-90 cdo:w-auto cdo:max-w-none cdo:bottom-[-7%] cdo:right-[-100px] cdo:md:right-[-90px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:-scale-x-100 cdo:opacity-30 cdo:-rotate-[30deg]",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Hoàng Nam",
    "bride": "Thảo Vy",
    "date": "2027-02-20"
  }
};
export default config;
