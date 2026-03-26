PRIMEGROW STORE DEMO - VS CODE PROJECT

FOLDER STRUCTURE
- index.html        -> Homepage
- shop.html         -> Product listing page
- product.html      -> Product detail page
- gallery.html      -> Large image album page
- about.html        -> About page
- contact.html      -> Contact / enquiry page
- login.html        -> Simple demo login page
- assets/css/style.css -> Main design styles
- assets/js/app.js     -> Main interactions
- assets/images/       -> Demo placeholder images with PrimeGrow Studio watermark

HOW TO OPEN IN VS CODE
1. Download and unzip the folder.
2. Open VS Code.
3. Click File > Open Folder.
4. Select the folder: primegrow-shop-demo
5. Open index.html.
6. Right click index.html and choose "Open with Live Server" if you use the Live Server extension.
   If you do not use Live Server, you can also open index.html directly in your browser.

HOW TO EDIT
- Change website name:
  Search for "PrimeGrow Store" in all HTML files.
- Change contact details:
  Open contact.html and edit the WhatsApp number and email.
- Change products:
  Open shop.html and edit product titles, prices, and descriptions.
- Change product detail page:
  Open product.html.
- Change gallery size:
  Open assets/js/app.js and change: const totalItems = 120;
- Change images:
  Replace any SVG file inside assets/images with your real JPG/PNG/SVG files.
  Then update the file name in the HTML if needed.

NOTES
- This is a static front-end demo.
- Login is demo-only and uses browser local storage.
- The gallery currently auto-generates 120 cards to look like a large album.
- All placeholder images already contain PrimeGrow Studio watermark styling.

GOOD NEXT UPGRADES
- Add cart page
- Add real product database
- Add admin dashboard
- Add WhatsApp order message auto-fill
- Add payment integration
