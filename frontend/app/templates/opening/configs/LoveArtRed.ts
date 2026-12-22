// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "hoa_tinh_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "hoa_tinh_red",
  "theme": {
    "background": "linear-gradient(165deg, #8B0000 0%, #C41230 45%, #8B0000 100%)",
    "baseColor": "#ffffff",
    "cardBg": "linear-gradient(to bottom right, #FFFFFF, #FFF5F5, #FFFFFF)",
    "textPrimary": "#D70C1B",
    "textSecondary": "rgba(215, 12, 27, 0.85)",
    "accent": "#D70C1B",
    "dividerColor": "rgba(215, 12, 27, 0.4)",
    "buttonBg": "#D70C1B",
    "buttonText": "#FFFFFF",
    "nameFill": {
      "fill": "#D70C1B",
      "stroke": "transparent",
      "strokeWidth": "0px"
    }
  },
  "fonts": {
    "couple": "\"Patrick Hand\", \"Baloo Bhaijaan\", cursive",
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
    "kind": "image",
    "src": "/templates/opening/img/bec5af5369d0.webp",
    "className": "cdo:w-9 cdo:h-9 cdo:object-contain"
  },
  "images": [
    {
      "src": "/templates/opening/img/77554fce183b.webp",
      "className": "cdo:w-[18%] cdo:top-[calc(6%+50px)] cdo:right-[4%] cdo:opacity-50 cdo:md:w-[13%] cdo:md:top-[16%] cdo:md:right-[14%]"
    },
    {
      "src": "/templates/opening/img/009f237aa1f7.webp",
      "className": "cdo:w-[16%] cdo:bottom-[calc(8%+50px)] cdo:left-[4%] cdo:opacity-50 cdo:md:w-[12%] cdo:md:bottom-[16%] cdo:md:left-[14%]"
    }
  ],
  "sample": {
    "groom": "Anh Tuấn",
    "bride": "Ngọc Lan",
    "date": "2027-09-27"
  }
};
export default config;
