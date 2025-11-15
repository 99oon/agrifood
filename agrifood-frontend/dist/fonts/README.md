# Font Installation Instructions

To use the Beltania font by Madatype Studio:

1. Download the Beltania font from Madatype Studio or font marketplaces
2. Convert the font to web formats (WOFF2, WOFF, TTF) 
3. Place the font files in this directory with these names:
   - beltania.woff2
   - beltania.woff  
   - beltania.ttf

The font has already been configured in:
- tailwind.config.js (as 'font-beltania')
- index.css (@font-face declaration)
- Hero.tsx (applied to main header)

Once you add the font files, the "AgriFood Agricultural Business" header will display in the Beltania font.
Currently using serif fallback fonts (Times New Roman, Georgia) until the actual font files are added.