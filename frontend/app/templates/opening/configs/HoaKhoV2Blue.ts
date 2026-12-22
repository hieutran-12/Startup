// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "hoa_kho_v2_blue" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "hoa_kho_v2_blue",
  "theme": {
    "background": "#556183",
    "cardBg": "rgba(255, 250, 242, 0.96)",
    "textPrimary": "#556183",
    "textSecondary": "rgba(85, 97, 131, 0.75)",
    "accent": "#8f7148",
    "buttonBg": "#556183",
    "buttonText": "#fffaf2"
  },
  "fonts": {
    "couple": "\"Beau Rivage\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Clicker Script\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#8f7148",
      "#556183",
      "#c7b48d",
      "#efe7d6"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/c1d492e2cd21.webp",
      "className": "cdo:h-36 cdo:w-auto cdo:max-w-none cdo:md:h-50 cdo:lg:h-50 cdo:bottom-[-5%] cdo:md:bottom-[-15%] cdo:left-[-14px] cdo:md:left-[67px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:opacity-100"
    },
    {
      "src": "/templates/opening/img/a497fea634d4.webp",
      "className": "cdo:h-16 cdo:w-auto cdo:max-w-none cdo:md:h-32 cdo:lg:h-36 cdo:top-[5%] cdo:left-[-14px] cdo:md:left-[-26px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:rotate-[25deg]",
      "fly": true,
      "float": 6
    },
    {
      "src": "/templates/opening/img/a497fea634d4.webp",
      "className": "cdo:h-16 cdo:w-auto cdo:max-w-none cdo:md:h-32 cdo:lg:h-36 cdo:bottom-[35%] cdo:right-[-14px] cdo:md:right-[-26px] cdo:translate-x-[6%] cdo:md:translate-x-[11%] cdo:-rotate-[25deg] cdo:-scale-x-100",
      "fly": true,
      "float": 7.5,
      "floatDelay": 1.4
    }
  ],
  "sample": {
    "groom": "Gia Huy",
    "bride": "Bảo Ngọc",
    "date": "2027-01-19"
  }
};
export default config;
