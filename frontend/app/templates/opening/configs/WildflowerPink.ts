// Sinh tự động bởi scripts/opening/gen-openings.mjs từ cấu hình ChungDoi "hoa_dai_pink" (mapping probable). Không sửa tay.
import type { OpeningConfig } from '../types';
const config: OpeningConfig = {
  "v": 1,
  "id": "hoa_dai_pink",
  "theme": {
    "background": "linear-gradient(to bottom right, #f6d2dc, #b75873, #8d3f57)",
    "baseColor": "#ffffff",
    "cardBg": "#fdf6f3",
    "textPrimary": "#b75873",
    "textSecondary": "rgba(86, 124, 34, 0.9)",
    "accent": "#b75873",
    "buttonBg": "#b75873",
    "buttonText": "#ffffff",
    "contentMaxWidth": "cdo:max-w-[300px] cdo:md:max-w-[380px] cdo:lg:max-w-[440px] cdo:mx-auto"
  },
  "fonts": {
    "couple": "\"Beau Rivage\", \"The Nautigal\", cursive",
    "accent": "\"Lora\", \"Times New Roman\", serif",
    "ampersand": "\"Clicker Script\", \"Beau Rivage\", cursive"
  },
  "particles": {
    "type": "flower",
    "colors": [
      "#b75873",
      "#e78fa5",
      "#f6d2dc",
      "#567c22",
      "#8fae5a",
      "#f3c969",
      "#ffffff"
    ]
  },
  "seal": {
    "kind": "heart"
  },
  "images": [
    {
      "src": "/templates/opening/img/fbaf7c5e8724.webp",
      "className": "cdo:w-[138px] cdo:md:w-[200px] cdo:lg:w-[280px] cdo:max-w-none cdo:top-[-5%] cdo:md:top-[-15%] cdo:left-[-36px] cdo:md:left-[-80px] cdo:opacity-100",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:-scale-y-100 cdo:-rotate-[1deg]",
      "sway": {
        "origin": "bottom right",
        "amplitude": 2,
        "duration": 6,
        "delay": 0.5,
        "tipAt": "top"
      }
    },
    {
      "src": "/templates/opening/img/fbaf7c5e8724.webp",
      "className": "cdo:w-[138px] cdo:md:w-[200px] cdo:lg:w-[280px] cdo:max-w-none cdo:bottom-[-5%] cdo:md:bottom-[-10%] cdo:right-[-40px] cdo:md:right-[-80px] cdo:opacity-100",
      "innerClassName": "cdo:w-full cdo:h-auto cdo:-scale-x-100 cdo:rotate-[-15deg]",
      "sway": {
        "origin": "bottom right",
        "amplitude": 2,
        "duration": 6,
        "delay": 0.5,
        "tipAt": "top"
      }
    }
  ],
  "sample": {
    "groom": "Anh Tuấn",
    "bride": "Ngọc Lan",
    "date": "2027-03-21"
  }
};
export default config;
