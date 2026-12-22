// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "double_dragon_red" (mapping probable). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "double_dragon_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #4a1212, #3a0e0e, #2a0808)",
    "baseColor": "#ffffff",
    "cardBg": "#a31d16",
    "textPrimary": "#f0d497",
    "textSecondary": "rgba(240, 212, 151, 0.85)",
    "accent": "#f0d497",
    "buttonBg": "#f0d497",
    "buttonText": "#4a1212"
  },
  "fonts": {
    "couple": "\"Playfair Display\", \"Baskerville\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#FFD700",
      "#FFC107",
      "#FF6B6B",
      "#FFE066"
    ]
  },
  "seal": {
    "kind": "mask"
  },
  "images": [
    {
      "src": "/templates/opening/img/9a3710e7e514.webp",
      "className": "cdo:w-[220px] cdo:md:w-[300px] cdo:-top-[50px] cdo:-left-[95px] cdo:md:-top-[80px] cdo:md:-left-[100px] cdo:opacity-30 cdo:rotate-[30deg] cdo:md:rotate-[30deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/1a320ae05e9c.webp",
      "className": "cdo:w-[220px] cdo:md:w-[300px] cdo:-bottom-[30px] cdo:-right-[120px] cdo:md:-bottom-[80px] cdo:md:-right-[110px] cdo:opacity-30 cdo:-rotate-[-30deg] cdo:md:-rotate-[-30deg]",
      "fly": true
    },
    {
      "src": "/templates/opening/img/932493a4e88c.webp",
      "className": "cdo:w-[50px] cdo:md:w-[70px] cdo:top-3 cdo:right-3 cdo:md:top-4 cdo:md:right-4 cdo:opacity-40"
    },
    {
      "src": "/templates/opening/img/2b66a2c0430b.webp",
      "className": "cdo:w-[50px] cdo:md:w-[70px] cdo:bottom-3 cdo:left-3 cdo:md:bottom-4 cdo:md:left-4 cdo:opacity-40 cdo:-scale-x-100"
    },
    {
      "src": "/templates/opening/img/bce862e2fbb4.webp",
      "className": "cdo:w-[50px] cdo:md:w-[70px] cdo:bottom-2 cdo:left-1/2 cdo:-translate-x-1/2 cdo:opacity-20"
    }
  ],
  "sample": {
    "groom": "Minh Quân",
    "bride": "Thu Hà",
    "date": "2027-04-22"
  }
};
export default config;
