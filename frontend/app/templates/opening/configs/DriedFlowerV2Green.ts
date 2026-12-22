// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "dried_flower_v2_green" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "dried_flower_v2_green",
  "theme": {
    "background": "#6c7e54",
    "cardBg": "rgba(255, 250, 242, 0.96)",
    "textPrimary": "#6c7e54",
    "textSecondary": "rgba(108, 126, 84, 0.75)",
    "accent": "#967928",
    "buttonBg": "#6c7e54",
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
      "#967928",
      "#6c7e54",
      "#c9d3b5",
      "#efe7d6"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/3967e02de848.webp",
      "className": "cdo:w-[90px] cdo:md:w-[120px] cdo:lg:w-[120px] cdo:max-w-none cdo:top-[-5%] cdo:left-[-14px] cdo:md:left-[-26px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%]",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:-scale-x-100 cdo:rotate-[20deg]",
      "fly": true,
      "sway": {
        "origin": "top left",
        "amplitude": 3,
        "duration": 4,
        "tipAt": "top"
      }
    },
    {
      "src": "/templates/opening/img/0e6708f316d6.webp",
      "className": "cdo:w-[64px] cdo:md:w-[90px] cdo:lg:w-[90px] cdo:max-w-none cdo:top-[25%] cdo:md:top-[15%] cdo:right-[-14px] cdo:md:right-[-26px] cdo:translate-x-[6%] cdo:md:translate-x-[11%]",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:-rotate-[25deg] cdo:-scale-x-100",
      "fly": true,
      "sway": {
        "origin": "top right",
        "amplitude": 3.5,
        "duration": 4.5,
        "delay": 0.8,
        "tipAt": "top"
      }
    },
    {
      "src": "/templates/opening/img/0831aaf1e7d7.webp",
      "className": "cdo:w-[327px] cdo:md:w-[500px] cdo:lg:w-[650px] cdo:max-w-none cdo:bottom-[-30%] cdo:right-[6px] cdo:md:right-[55px] cdo:translate-x-[6%] cdo:md:translate-x-[11%]",
      "innerClassName": "cdo:w-full cdo:h-auto"
    }
  ],
  "sample": {
    "groom": "Hoàng Nam",
    "bride": "Thảo Vy",
    "date": "2027-08-26"
  }
};
export default config;
