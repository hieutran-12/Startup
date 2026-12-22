// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "song_hac_red" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "song_hac_red",
  "theme": {
    "background": "linear-gradient(to bottom right, #780002, #610102, #280000)",
    "baseColor": "#ffffff",
    "cardBg": "#97110E",
    "textPrimary": "#FFE8A4",
    "textSecondary": "rgba(246, 239, 234, 0.85)",
    "accent": "#FFE8A4",
    "buttonBg": "#FFE8A4",
    "buttonText": "#920002",
    "inviteMessageClass": "cdo:max-w-[300px] cdo:lg:max-w-[380px] cdo:mx-auto cdo:mb-12 cdo:md:mb-0"
  },
  "fonts": {
    "couple": "\"Carattere\", \"EB Garamond\", \"Times New Roman\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Ms Madi\", \"Carattere\", cursive"
  },
  "particles": {
    "type": "happiness",
    "colors": [
      "#FFE8A4",
      "#F6EFEA",
      "#E23B2B",
      "#920002"
    ]
  },
  "seal": {
    "kind": "image",
    "src": "/templates/opening/img/23e079ccc0d8.webp",
    "className": "cdo:w-[52px] cdo:h-[52px] cdo:object-contain"
  },
  "images": [
    {
      "src": "/templates/opening/img/394366564e11.webp",
      "className": "cdo:w-[724px] cdo:md:w-[724px] cdo:max-w-none cdo:bottom-[-5%] cdo:opacity-50"
    },
    {
      "src": "/templates/opening/img/0feb21515575.webp",
      "className": "cdo:w-[154px] cdo:md:w-[200px] cdo:max-w-none cdo:top-[7%] cdo:left-[-54px] cdo:md:left-[-42px]",
      "fly": true,
      "sway": {
        "origin": "top left",
        "amplitude": 2,
        "duration": 4,
        "tipAt": "top"
      }
    },
    {
      "src": "/templates/opening/img/0feb21515575.webp",
      "className": "cdo:w-[104px] cdo:md:w-[150px] cdo:max-w-none cdo:bottom-[10%] cdo:right-[-34px] cdo:md:right-[-42px]",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:-scale-x-100",
      "fly": true,
      "sway": {
        "origin": "bottom right",
        "amplitude": 3,
        "duration": 5,
        "delay": 0.8,
        "tipAt": "top"
      }
    },
    {
      "src": "/templates/opening/img/ec496fb33b86.webp",
      "className": "cdo:w-[164px] cdo:md:w-[230px] cdo:max-w-none cdo:top-[-17px] cdo:md:top-[-33px] cdo:right-[-21px] cdo:md:right-[-40px]",
      "above": true,
      "sway": {
        "origin": "right",
        "amplitude": 3,
        "duration": 6,
        "tipAt": "left"
      }
    },
    {
      "src": "/templates/opening/img/e81decaebcd1.webp",
      "className": "cdo:w-[141px] cdo:md:w-[195px] cdo:max-w-none cdo:bottom-[-13px] cdo:md:bottom-[-25px] cdo:left-[-41px] cdo:md:left-[-80px]",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:-scale-x-100",
      "above": true,
      "sway": {
        "origin": "right",
        "amplitude": 3,
        "duration": 7,
        "delay": 1.2,
        "tipAt": "right"
      }
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-03-12"
  }
};
export default config;
