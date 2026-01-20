# Image and Header Fix TODO

## Tasks

- [x] 1. Update `products.html` - Fix header structure to match other pages
- [x] 2. Update `products.js` - Replace Unsplash URLs with local asset paths + BASE_URL
- [x] 3. Update `product-detail.js` - Replace Unsplash URLs with local asset paths + BASE_URL
- [x] 4. Update `projects.js` - Replace Unsplash URLs with local asset paths + BASE_URL
- [x] 5. Update `services.js` - Add BASE_URL and updateServiceImages() function
- [x] 6. Update `about.js` - Add BASE_URL, update team images, add updateWorkshopImages() function

## Progress

All tasks completed! ✅

### Summary of Changes:

1. **products.html**: Updated header to use `header-container`, `header-logo`, `header-nav`, `header-nav-link`, `header-menu-btn` classes. Updated mobile menu and sticky CTA bar.

2. **products.js**: 
   - Added `const BASE_URL = import.meta.env.BASE_URL || '/'`
   - Replaced 20 Unsplash URLs with `${BASE_URL}assets/images/products/product-{1-20}.jpg`
   - Updated product-detail links to use `${BASE_URL}product-detail.html`

3. **product-detail.js**: 
   - Added `const BASE_URL = import.meta.env.BASE_URL || '/'`
   - Replaced all product images and gallery images with local paths
   - Updated all internal links (products.html, contact.html, product-detail.html) to use BASE_URL

4. **projects.js**: 
   - Added `const BASE_URL = import.meta.env.BASE_URL || '/'`
   - Replaced 9 project images with `${BASE_URL}assets/images/projects/project-{01-09}.jpg`

5. **services.js**: 
   - Added `const BASE_URL = import.meta.env.BASE_URL || '/'`
   - Added `updateServiceImages()` function to dynamically update 16 service images
   - Images updated: interior (4), woodwork (4), metal (4), fitout (4)

6. **about.js**: 
   - Added `const BASE_URL = import.meta.env.BASE_URL || '/'`
   - Updated 4 team member images to use `${BASE_URL}assets/images/projects/team-{01-04}.jpg`
   - Added `updateWorkshopImages()` function to update workshop images in HTML

## Testing Results

All pages tested and verified:
- ✅ Products page - All 20 product images loading correctly
- ✅ Product Detail page - Product images and gallery loading correctly
- ✅ Projects page - All 9 project images loading correctly
- ✅ Services page - All 16 service images loading correctly (interior, woodwork, metal, fitout)
- ✅ About page - Workshop images and 4 team member images loading correctly
- ✅ Header navigation consistent across all pages
