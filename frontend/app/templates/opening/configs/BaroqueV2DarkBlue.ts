// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "baroque_v2_darkblue" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "baroque_v2_darkblue",
  "theme": {
    "background": "radial-gradient(ellipse at top, #0f2f57 0%, #001a3a 55%, #000d1d 100%)",
    "baseColor": "#ffffff",
    "cardBg": "linear-gradient(rgba(15,47,87,0.62), rgba(15,47,87,0.62)), url(\"/templates/opening/img/dfb8de54361e.webp\") 50% 0 / 100% auto repeat, #0f2f57",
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
      "#1b4a86"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/467b0fc38490.webp",
      "className": "cdo:z-0 cdo:h-auto cdo:w-[140px] cdo:max-w-none cdo:opacity-90 cdo:md:w-[160px] cdo:-top-[20px] cdo:-left-[20px] cdo:md:-top-[20px] cdo:md:-left-[20px] cdo:-scale-x-100"
    },
    {
      "src": "/templates/opening/img/f13c9b2b6e0b.webp",
      "className": "cdo:z-0 cdo:h-auto cdo:w-[140px] cdo:max-w-none cdo:opacity-90 cdo:md:w-[160px] cdo:-bottom-[20px] cdo:-right-[20px] cdo:md:-bottom-[20px] cdo:md:-right-[10px] cdo:-scale-x-100"
    }
  ],
  "sample": {
    "groom": "Gia Huy",
    "bride": "Bảo Ngọc",
    "date": "2027-04-13"
  }
};
export default config;
