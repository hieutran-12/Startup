// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "chibi_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "chibi_red",
  "theme": {
    "background": "#fef0e0",
    "cardBg": "#fef8f0",
    "textPrimary": "#9e2a2b",
    "textSecondary": "rgba(158, 42, 43, 0.75)",
    "accent": "#c44d4d",
    "buttonBg": "#9e2a2b",
    "buttonText": "#fef0e0"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", \"EB Garamond\", cursive",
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
      "src": "/templates/opening/img/5e441d3e9adf.webp",
      "className": "cdo:w-[50px] cdo:md:w-[70px] cdo:top-[60px] cdo:-left-[5px] cdo:md:top-[45px] cdo:md:left-[10px]"
    },
    {
      "src": "/templates/opening/img/5e441d3e9adf.webp",
      "className": "cdo:w-[45px] cdo:md:w-[65px] cdo:top-[65px] cdo:-right-[5px] cdo:md:top-[48px] cdo:md:right-[10px] cdo:-scale-x-100"
    },
    {
      "src": "/templates/opening/img/fad15430abbd.webp",
      "className": "cdo:w-[30px] cdo:md:w-[40px] cdo:top-[30px] cdo:right-[20px] cdo:md:top-[25px] cdo:md:right-[30px] cdo:opacity-30"
    },
    {
      "src": "/templates/opening/img/fad15430abbd.webp",
      "className": "cdo:w-[25px] cdo:md:w-[35px] cdo:bottom-[40px] cdo:left-[15px] cdo:md:bottom-[30px] cdo:md:left-[25px] cdo:opacity-25 cdo:rotate-12"
    },
    {
      "src": "/templates/opening/img/d0c5b672f7a0.webp",
      "className": "cdo:w-full cdo:top-0 cdo:left-0"
    },
    {
      "src": "/templates/opening/img/77866201c490.webp",
      "className": "cdo:w-[200px] cdo:md:w-[250px] cdo:top-1/2 cdo:left-1/2 cdo:-translate-x-1/2 cdo:-translate-y-1/2 cdo:opacity-5"
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-06-24"
  }
};
export default config;
