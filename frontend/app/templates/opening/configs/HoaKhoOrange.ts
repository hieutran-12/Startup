// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "hoa_kho_orange" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "hoa_kho_orange",
  "theme": {
    "background": "#e08a3c",
    "cardBg": "rgba(253, 247, 237, 0.96)",
    "textPrimary": "#4c611b",
    "textSecondary": "rgba(76, 97, 27, 0.75)",
    "accent": "#f26100",
    "buttonBg": "#4c611b",
    "buttonText": "#fdf7ed"
  },
  "fonts": {
    "couple": "\"Carattere\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Whisper\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#f26100",
      "#f0a35c",
      "#f7e2c4",
      "#4c611b"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/3951c39a5e63.webp",
      "className": "cdo:h-36 cdo:w-auto cdo:max-w-none cdo:md:h-50 cdo:lg:h-50 cdo:-top-[22px] cdo:md:-top-[75px] cdo:left-[-35%] cdo:md:left-[-15%] cdo:md:rotate-[30deg] cdo:md:-scale-x-100"
    },
    {
      "src": "/templates/opening/img/3951c39a5e63.webp",
      "className": "cdo:h-36 cdo:w-auto cdo:max-w-none cdo:md:h-50 cdo:lg:h-50 cdo:-bottom-[22px] cdo:md:bottom-[293px] cdo:right-[-35%] cdo:md:right-[-15%] cdo:md:rotate-[-30deg] cdo:-scale-x-100 cdo:-scale-y-100"
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-09-18"
  }
};
export default config;
