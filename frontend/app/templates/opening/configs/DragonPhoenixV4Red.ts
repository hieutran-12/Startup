// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "dragon_phoenix_v4_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "dragon_phoenix_v4_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #A50000, #8C0000, #5A0000)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(255, 211, 144, 0.1)",
    "textPrimary": "#FFD390",
    "textSecondary": "rgba(255, 232, 196, 0.85)",
    "accent": "#FFD390",
    "buttonBg": "#FFD390",
    "buttonText": "#8C0000",
    "inviteMessageClass": "cdo:max-w-[300px] cdo:lg:max-w-[380px] cdo:mx-auto cdo:mb-14 cdo:md:mb-0"
  },
  "fonts": {
    "couple": "\"Carattere\", \"EB Garamond\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Ms Madi\", \"Carattere\", cursive"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#FFD390",
      "#FFE8C4",
      "#E23B2B",
      "#8C0000"
    ]
  },
  "seal": {
    "kind": "image",
    "src": "/templates/opening/img/5d09c8e1d7f4.webp",
    "className": "cdo:w-[52px] cdo:h-[52px] cdo:object-contain"
  },
  "images": [
    {
      "src": "/templates/opening/img/f076c015a508.webp",
      "className": "cdo:h-[190px] cdo:md:h-[260px] cdo:w-auto cdo:max-w-none cdo:top-[-2%] cdo:left-[-59px] cdo:md:left-[-82px] cdo:opacity-100",
      "fly": true
    },
    {
      "src": "/templates/opening/img/97bd62962e1b.webp",
      "className": "cdo:h-[175px] cdo:md:h-[225px] cdo:w-auto cdo:max-w-none cdo:bottom-[-4%] cdo:right-[-40px] cdo:md:right-[-44px] cdo:opacity-100",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Quốc Bảo",
    "bride": "Khánh Vy",
    "date": "2027-01-23"
  }
};
export default config;
