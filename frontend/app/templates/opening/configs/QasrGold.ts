// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "qasr_gold" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "qasr_gold",
  "theme": {
    "background": "linear-gradient(to bottom right, rgba(110,100,51,0.82), rgba(84,78,39,0.82), rgba(58,53,32,0.82)), url(\"/templates/opening/img/5e663bfd2d85.webp\") center / cover",
    "baseColor": "#ffffff",
    "cardBg": "rgba(249, 241, 230, 0.98)",
    "textPrimary": "#544E27",
    "textSecondary": "rgba(84, 78, 39, 0.78)",
    "accent": "#544E27",
    "buttonBg": "#544E27",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#e7dfc9",
      "#d8cbab",
      "#f9f1e6",
      "#cdbf99"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/dd97f099f6fd.webp",
      "className": "cdo:w-[38%] cdo:md:w-[29%] cdo:max-w-[200px] cdo:md:max-w-[182px] cdo:top-1/2 cdo:left-0 cdo:-translate-x-[35%] cdo:-translate-y-1/2 cdo:opacity-70",
      "fly": true
    },
    {
      "src": "/templates/opening/img/863702ea0654.webp",
      "className": "cdo:w-[60%] cdo:md:w-[46%] cdo:max-w-[312px] cdo:md:max-w-[280px] cdo:top-1/2 cdo:right-0 cdo:translate-x-[35%] cdo:-translate-y-[42%] cdo:opacity-70",
      "fly": true
    },
    {
      "src": "/templates/opening/img/19c78f32053b.webp",
      "className": "cdo:w-[96%] cdo:max-w-[460px] cdo:md:max-w-[520px] cdo:bottom-0 cdo:left-1/2 cdo:-translate-x-1/2 cdo:translate-y-[24%] cdo:opacity-70",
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
