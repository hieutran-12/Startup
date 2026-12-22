// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "desert_bloom_brown" (mapping confirmed). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "desert_bloom_brown",
  "theme": {
    "background": "linear-gradient(to bottom right, #fdf5e8, #623A1F)",
    "baseColor": "#ffffff",
    "cardBg": "rgba(253, 247, 236, 0.97)",
    "textPrimary": "#443e1d",
    "textSecondary": "rgba(160, 88, 43, 0.9)",
    "accent": "#a0582b",
    "buttonBg": "#443e1d",
    "buttonText": "#ffffff",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Viaoda Libre\", serif",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Baskerville\", \"Times New Roman\", serif"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#a0582b",
      "#c08552",
      "#7d8c5c",
      "#443e1d",
      "#e0b784"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/3fb5fc83fd07.webp",
      "className": "cdo:inset-0 cdo:h-full cdo:w-full cdo:object-cover cdo:opacity-60"
    },
    {
      "src": "/templates/opening/img/e04d66d7d7de.webp",
      "className": "cdo:h-25 cdo:md:h-35 cdo:lg:h-35 cdo:w-auto cdo:max-w-none cdo:top-[10%] cdo:md:top-[15%] cdo:right-[-62px] cdo:md:right-[-90px] cdo:scale-x-[-1] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%] cdo:rotate-[35deg] cdo:opacity-10"
    },
    {
      "src": "/templates/opening/img/5027fa5871d2.webp",
      "className": "cdo:w-[201px] cdo:md:w-[250px] cdo:lg:w-[250px] cdo:max-w-none cdo:bottom-[-6%] cdo:left-[-22px] cdo:md:left-[-26px] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%]",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:scale-x-[-1] cdo:opacity-10",
      "sway": {
        "origin": "bottom left",
        "amplitude": 5,
        "duration": 5,
        "delay": 0.6,
        "tipAt": "top"
      }
    },
    {
      "src": "/templates/opening/img/99ca6d7ca0dd.webp",
      "className": "cdo:h-36 cdo:md:h-50 cdo:lg:h-50 cdo:w-auto cdo:max-w-none cdo:top-[-6%] cdo:left-[-22px] cdo:md:left-[-26px] cdo:scale-x-[-1] cdo:-translate-x-[6%] cdo:md:-translate-x-[11%]"
    },
    {
      "src": "/templates/opening/img/1e70a26ddd61.webp",
      "className": "cdo:h-46 cdo:md:h-60 cdo:lg:h-60 cdo:w-auto cdo:max-w-none cdo:bottom-[-3%] cdo:right-[-44px] cdo:md:right-[-50px] cdo:translate-x-[6%] cdo:md:translate-x-[11%]"
    }
  ],
  "sample": {
    "groom": "Đăng Khoa",
    "bride": "Mỹ Duyên",
    "date": "2027-01-21"
  }
};
export default config;
