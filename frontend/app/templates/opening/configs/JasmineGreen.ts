// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "jasmine_green" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "jasmine_green",
  "theme": {
    "background": "linear-gradient(to bottom right, rgb(255, 255, 255), rgba(29, 80, 48, 0.96))",
    "baseColor": "#ffffff",
    "cardBg": "url(\"/templates/opening/img/bc18efc2bc10.webp\") 0 0 / 100% auto repeat, #f5f4f2",
    "textPrimary": "#2e4733",
    "textSecondary": "rgba(169, 135, 78, 0.9)",
    "accent": "#a9874e",
    "buttonBg": "#2e4733",
    "buttonText": "#ffffff",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Alex Brush\", \"The Nautigal\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#2e4733",
      "#6f8a6a",
      "#a9874e",
      "#efeae0"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/28ec17f120cd.webp",
      "className": "cdo:pointer-events-none cdo:z-0 cdo:top-[-5%] cdo:md:top-[-20%] cdo:left-[-14px] cdo:md:left-[-5px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:h-40 cdo:md:h-72 cdo:lg:h-72 cdo:w-auto cdo:max-w-none cdo:rotate-[25deg] cdo:opacity-90",
      "fly": true
    },
    {
      "src": "/templates/opening/img/67122da4eb76.webp",
      "className": "cdo:pointer-events-none cdo:z-0 cdo:bottom-[-7%] cdo:md:bottom-[-16%] cdo:right-[-14px] cdo:md:right-[-26px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:h-36 cdo:md:h-65 cdo:lg:h-65 cdo:w-auto cdo:max-w-none cdo:opacity-90",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Anh Tuấn",
    "bride": "Ngọc Lan",
    "date": "2027-03-21"
  }
};
export default config;
