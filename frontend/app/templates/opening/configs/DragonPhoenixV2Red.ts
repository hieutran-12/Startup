// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "dragon_phoenix_v2_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "dragon_phoenix_v2_red",
  "theme": {
    "background": "url(\"/templates/opening/img/fe3b9ede43c4.jpg\") center/cover",
    "baseColor": "#ffffff",
    "cardBg": "#680d0e",
    "textPrimary": "#e9ce9e",
    "textSecondary": "rgba(233, 206, 158, 0.8)",
    "accent": "#e9ce9e",
    "buttonBg": "#e9ce9e",
    "buttonText": "#4a0808"
  },
  "fonts": {
    "couple": "\"EB Garamond\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#D4A017",
      "#C41E3A",
      "#E8A735",
      "#B22222"
    ]
  },
  "seal": {
    "kind": "mask"
  },
  "images": [
    {
      "src": "/templates/opening/img/a7318af93996.webp",
      "className": "cdo:w-[200px] cdo:md:w-[280px] cdo:-top-[10px] cdo:-left-[70px] cdo:md:-top-[20px] cdo:md:-left-[90px] cdo:opacity-30",
      "fly": true
    },
    {
      "src": "/templates/opening/img/6e4d7f8a99b9.webp",
      "className": "cdo:w-[200px] cdo:md:w-[280px] cdo:-bottom-[40px] cdo:-right-[70px] cdo:md:-bottom-[100px] cdo:md:-right-[90px] cdo:opacity-30",
      "fly": true
    },
    {
      "src": "/templates/opening/img/ef2738efb1fe.webp",
      "className": "cdo:w-[80px] cdo:md:w-[100px] cdo:top-2 cdo:right-2 cdo:md:top-3 cdo:md:right-3 cdo:opacity-20"
    }
  ],
  "sample": {
    "groom": "Quốc Bảo",
    "bride": "Khánh Vy",
    "date": "2027-05-23"
  }
};
export default config;
