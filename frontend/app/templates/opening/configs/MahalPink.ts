// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "mahal_pink" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "mahal_pink",
  "theme": {
    "background": "linear-gradient(to bottom right, rgba(125,39,50,0.82), rgba(160,80,86,0.78), rgba(102,112,73,0.76)), url(\"/templates/opening/img/336521cf96d4.webp\") center / cover",
    "baseColor": "#ffffff",
    "cardBg": "rgba(252, 241, 224, 0.98)",
    "textPrimary": "#7d2732",
    "textSecondary": "rgba(125, 39, 50, 0.72)",
    "accent": "#667049",
    "buttonBg": "#7d2732",
    "buttonText": "#ffffff",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Alex Brush\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#e49ab0",
      "#d4778f",
      "#667049",
      "#fcf1e0"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/56b49979db71.webp",
      "className": "cdo:pointer-events-none cdo:z-0 cdo:bottom-[-10%] cdo:left-1/2 cdo:-translate-x-1/2 cdo:h-[450px] cdo:md:h-[560px] cdo:opacity-30 cdo:w-auto cdo:max-w-none"
    }
  ],
  "sample": {
    "groom": "Quốc Bảo",
    "bride": "Khánh Vy",
    "date": "2027-02-11"
  }
};
export default config;
