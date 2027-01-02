CRAFT BY MEESHA • 2027 LUXURY COLLECTION
=======================================

START HERE / මුලින්ම කරන්න
1. Extract the ZIP file (right-click > Extract All).
2. Keep index.html, app.js, styles.css, products.js, images and fonts together.
3. Double-click index.html to preview the website in Chrome or Edge.
   No npm, build step or paid hosting is needed.

GITHUB PAGES / GitHub එකට දාන විදිහ
1. Open your existing Craft By Meesha repository.
2. Save a backup of your old website before changing it.
3. Choose Add file > Upload files. Upload the CONTENTS of the extracted ZIP
   (including the images and fonts folders), not the ZIP file itself.
4. Commit the changes. Make sure index.html is at the repository root.
5. If using GitHub Pages, check Settings > Pages and use your existing
   branch/folder configuration. Wait for deployment to finish and refresh.

CHANGE PRODUCTS / Photos, names, prices වෙනස් කරන්න
- Open products.js. Each object is one frock.
- To change the price, change price:2300 to the correct amount.
- To change a name, change name:'Stripe Summer Frock'.
- To replace a photo, upload it into images/ then set image:'images/your-photo.jpg'.
- If you have real matching cutout front/back images, set image and back.
- For a photo try-on overlay, use a matching garment mask, set mask to its path.
  The mask must have exactly the same dimensions and framing as its image.
- Set price:null when the price is not confirmed. This enables price enquiry
  through WhatsApp instead of an add-to-bag button.
- Categories: Mini or Midi. Add new:true to show under New arrivals.
- Existing 5 prices were kept unchanged. Three additional supplied dress styles
  have no stated price, so they display Ask for price. Verify inferred categories,
  names and size availability before publishing.
- Edit whatsapp, instagram, facebook, tiktok at the top of products.js if needed.

HOW THE FEATURES WORK
- Purple floating hero, orbit animation, particles and animated logo.
- Product viewer uses a draggable perspective tilt; for 3 products the supplied
  front/back images swap as you rotate. Auto spin and front/back controls are included.
  This is an interactive photo-based 3D LOOK, not a true 3D model with side geometry.
- Try-On studio supports the 3 products with supplied garment masks.
  Upload an image locally, select a frock, drag and adjust its overlay.
  No AI photo service or body transformation is used. The photo stays in the
  current browser tab, is not stored in localStorage and is not sent to a server.
  The overlay is illustrative only and cannot predict actual fit.
- Wishlist and shopping bag use browser localStorage. The order summary and
  totals are calculated automatically. COD checkout opens a WhatsApp draft.
  The customer must press Send in WhatsApp; there is no payment processor or server.
- Delivery fee and exchange terms must be confirmed with the customer.
- Local fonts provided with their licenses. Images are taken from your original project.

Verification: JavaScript syntax and DOM-based functional smoke tests passed
for filters, search, wishlist, front/back, cart size/quantity/totals, persistence,
checkout summary and garment adjustment. Asset and HTML reference checks passed.
A full real browser visual test was not available in the build environment.
