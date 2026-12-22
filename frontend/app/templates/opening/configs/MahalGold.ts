// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "mahal_gold" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "mahal_gold",
  "theme": {
    "background": "linear-gradient(to bottom right, rgba(100,14,27,0.86), rgba(140,45,45,0.82), rgba(171,122,69,0.80)), url(\"/templates/opening/img/0fee89c3d30b.webp\") center / cover",
    "baseColor": "#ffffff",
    "cardBg": "rgba(247, 227, 205, 0.98)",
    "textPrimary": "#640e1b",
    "textSecondary": "rgba(100, 14, 27, 0.72)",
    "accent": "#ab7a45",
    "buttonBg": "#640e1b",
    "buttonText": "#ffffff"
  },
  "fonts": {
    "couple": "\"The Nautigal\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Alex Brush\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#d8407a",
      "#e0698f",
      "#ab7a45",
      "#f7e3cd"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/9d3090bdf45a.webp",
      "className": "cdo:w-[46%] cdo:md:w-[38%] cdo:max-w-[220px] cdo:top-0 cdo:left-0 cdo:-translate-x-[22%] cdo:-translate-y-[24%] cdo:-scale-x-100",
      "fly": true
    },
    {
      "src": "/templates/opening/img/9d3090bdf45a.webp",
      "className": "cdo:w-[42%] cdo:md:w-[34%] cdo:max-w-[200px] cdo:bottom-0 cdo:right-0 cdo:translate-x-[20%] cdo:translate-y-[18%] cdo:-scale-y-100",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-01-10"
  }
};
export default config;
