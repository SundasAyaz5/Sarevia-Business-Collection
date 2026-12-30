# Project Guidance

## Project structure

- `index.html` contains the semantic page structure and fixed site content.
- `style.css` contains all presentation, responsive layouts, themes, and motion.
- `script.js` contains the editable `SETTINGS` and `PRODUCTS` data plus site interactions.
- `assets/` contains the local product and brand images.

## Editing rules

- Use plain HTML, CSS, and vanilla JavaScript; do not add a framework or build step.
- Keep product names, prices, descriptions, and image paths in the `PRODUCTS` array.
- Keep WhatsApp and social profile configuration in `SETTINGS`; do not duplicate contact URLs in markup.
- Use local, descriptive asset filenames and update the matching product data when adding an image.
- Preserve semantic HTML, accessible labels, keyboard interaction, and reduced-motion support.
- Check responsive layouts at mobile, tablet, and desktop widths; avoid horizontal overflow.
- Do not invent product details, material or durability claims, policies, payment methods, or customer testimonials.
- Keep WhatsApp ordering and contact form behavior explicit; do not imply that orders or messages are stored on a server.

## Validation

- Open `index.html` directly in a browser to verify the site.
- Check navigation targets, product image loading, theme persistence, FAQ behavior, form validation, and WhatsApp links after relevant changes.
- Confirm edited files contain no syntax errors and that page behavior still works at narrow viewport widths.
