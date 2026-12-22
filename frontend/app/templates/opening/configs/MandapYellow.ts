// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "mandap_yellow" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "mandap_yellow",
  "theme": {
    "background": "linear-gradient(to bottom right, rgba(253, 240, 205, 0.97), rgba(137, 97, 46, 0.55))",
    "baseColor": "#ffffff",
    "cardBg": "rgba(253, 240, 205, 0.97)",
    "textPrimary": "#3B5600",
    "textSecondary": "#810000",
    "accent": "#3B5600",
    "buttonBg": "#3B5600",
    "buttonText": "#ffffff",
    "nameAutoFit": true
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Alex Brush\", \"The Nautigal\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#f2a33c",
      "#e8743b",
      "#f6d365",
      "#c76a8a",
      "#89612e",
      "#4f7a34"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/189932f6c165.webp",
      "className": "cdo:absolute cdo:left-1/2 cdo:top-[-10%] cdo:md:top-[-32%] cdo:h-55 cdo:md:h-70 cdo:lg:h-70 cdo:w-auto cdo:max-w-none cdo:-translate-x-1/2 cdo:-scale-x-100 cdo:opacity-20",
      "fly": true
    },
    {
      "src": "/templates/opening/img/9eb1b7ccba8a.webp",
      "className": "cdo:h-60 cdo:w-auto cdo:max-w-none cdo:bottom-[-20px] cdo:left-[-50px] cdo:opacity-20",
      "fly": true
    },
    {
      "src": "/templates/opening/img/749cee532264.webp",
      "className": "cdo:h-60 cdo:w-auto cdo:max-w-none cdo:bottom-[-20px] cdo:right-[-40px] cdo:opacity-20",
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
