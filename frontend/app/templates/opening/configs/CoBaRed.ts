// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "co_ba_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "co_ba_red",
  "theme": {
    "background": "linear-gradient(165deg, #4a3428 0%, #352518 45%, #241a12 100%)",
    "baseColor": "#ffffff",
    "cardBg": "linear-gradient(to bottom right, #f8f3e0, #efe6d0, #f8f3e0)",
    "textPrimary": "#542e08",
    "textSecondary": "rgba(84, 46, 8, 0.88)",
    "accent": "#c32a29",
    "dividerColor": "rgba(84, 46, 8, 0.45)",
    "buttonBg": "#c32a29",
    "buttonText": "#f8f3e0",
    "nameFill": {
      "fill": "#c32a29",
      "stroke": "transparent",
      "strokeWidth": "0px"
    }
  },
  "fonts": {
    "couple": "\"Bungee\", sans-serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "confetti",
    "colors": [
      "#CC0033",
      "#B80030",
      "#FF0040",
      "#AA0028"
    ]
  },
  "seal": {
    "kind": "image",
    "src": "/templates/opening/img/7c68ebf30e13.webp",
    "className": "cdo:w-9 cdo:h-9 cdo:object-contain"
  },
  "images": [
    {
      "src": "/templates/opening/img/65daee5e184b.webp",
      "className": "cdo:w-[115%] cdo:max-w-none cdo:left-1/2 cdo:top-[calc(12%_-_30px)] cdo:-translate-x-1/2 cdo:opacity-20",
      "fly": true
    }
  ],
  "sample": {
    "groom": "Gia Huy",
    "bride": "Bảo Ngọc",
    "date": "2027-07-25"
  }
};
export default config;
