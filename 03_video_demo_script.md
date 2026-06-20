# LuxeCart – 5-Minute Video Demo Script
## Part 3: Complete Narration & Demo Flow

---

**TOTAL RUNTIME:** ~5 Minutes 00 Seconds
**FORMAT:** Screen recording with voice-over narration
**TONE:** Professional, confident, conversational

---

### PRE-RECORDING CHECKLIST
- [ ] Clear browser history/LocalStorage before recording
- [ ] Set browser zoom to 100%
- [ ] Close all unrelated tabs
- [ ] Use a full-screen browser window
- [ ] Ensure microphone is clear and room is quiet
- [ ] Have the LuxeCart project open in a local server or browser

---

## SCRIPT

---

### [0:00 – 0:30] INTRODUCTION

**[SCREEN: Show a plain screen or title card with "LuxeCart — Demo" then open the browser]**

> "Hello, and welcome. My name is [Your Name], and today I'm going to walk you through **LuxeCart** — a modern, full-featured E-Commerce website I built as my capstone project during my front-end web development internship at QWT.

> LuxeCart is a complete, multi-page shopping experience built entirely with **HTML5, CSS3, JavaScript, Bootstrap 5, and the browser's LocalStorage API** — no backend, no server, just clean front-end engineering.

> In the next five minutes, I'll show you every feature of the application, explain the technical decisions behind each one, and give you a sense of the level of craft and intention that went into building this project.

> Let's start from the very beginning — the Home Page."

---

### [0:30 – 1:10] HOME PAGE

**[SCREEN: Navigate to index.html, let the page load fully, then slowly scroll down]**

> "Here's the LuxeCart Home Page. The first thing you'll notice is the design language — a warm cream background, deep charcoal text, and gold accents. I chose **Playfair Display** for the headings to give the site a premium, editorial feel, and **Poppins** for body text to keep it clean and readable.

> The hero banner immediately communicates the brand promise: 'Curated. Elegant. Yours.' The call-to-action button — 'Shop Now' — is prominent and leads directly to the Products page.

**[SCREEN: Scroll to the Featured Products section]**

> Scrolling down, we have the **Featured Products** section, which dynamically renders a curated selection from the product data module. These cards are rendered entirely with JavaScript — there's no hardcoded HTML for individual products. Each card shows the product image, name, category, rating, and price.

**[SCREEN: Hover over a product card to show hover effect]**

> You can see the smooth hover animation on the cards — a subtle lift and shadow effect created with CSS transitions, adding that premium, interactive feel.

**[SCREEN: Scroll to footer]**

> The page ends with a clean footer with navigation links. The entire layout is built with Bootstrap 5's grid and collapses perfectly on smaller screens — which we'll see later."

---

### [1:10 – 1:55] PRODUCTS PAGE

**[SCREEN: Click "Shop Now" or "Products" in the navbar — navigate to products.html]**

> "This is the **Products Page** — the heart of the application. All products are rendered dynamically from a central JavaScript data array.

**[SCREEN: Point to/highlight the search bar, filter bar, and sort dropdown]**

> The page has three main interaction controls at the top: a **Search bar**, **Category Filters**, and a **Sort dropdown**. What makes this technically interesting is that all three work simultaneously. Internally, the application runs a three-stage pipeline every time any control changes: first it filters by category, then it searches within the filtered results, then it sorts the final set — always in that order, always starting from the complete product array.

**[SCREEN: Scroll through the product grid]**

> The product grid is fully responsive. On this desktop view, you're seeing four products per row. On a tablet, it drops to two. On mobile, it goes single-column. This is achieved through Bootstrap's breakpoint classes combined with custom CSS.

> Each product card shows the product image, name, category badge, star rating, price, and an 'Add to Cart' button."

---

### [1:55 – 2:35] SEARCH, FILTER & SORT

**[SCREEN: Click on a category filter button — e.g., "Electronics"]**

> "Let me show you the filtering in action. I'll click on the 'Electronics' category filter...

**[SCREEN: Product grid updates to show only Electronics products]**

> ...and the grid instantly updates to show only Electronics products. No page reload — just JavaScript filtering the data array and re-rendering the grid. The active filter is highlighted so the user always knows what's applied.

**[SCREEN: Type a search query in the search bar — e.g., "pro"]**

> Now let me type in the search bar while the filter is active...

**[SCREEN: Grid narrows to products matching both filter and search]**

> The search works within the filtered results — it checks both product names and descriptions. Notice how both conditions are applied simultaneously.

**[SCREEN: Open the sort dropdown and select "Price: Low to High"]**

> Now I'll sort by Price: Low to High...

**[SCREEN: Grid reorders by price, still respecting filter and search]**

> The products reorder by price while still respecting the active category filter and search query. All three controls are coordinated through that pipeline architecture I mentioned earlier.

**[SCREEN: Click 'Clear Filters' or 'All' to reset]**

> Clearing the filters resets everything back to the full catalogue."

---

### [2:35 – 3:10] PRODUCT DETAILS PAGE

**[SCREEN: Click on any product card to navigate to product-details.html]**

> "Clicking any product opens the **Product Details Page**. Notice the URL — it has a query parameter: `?id=3`. This is the technical mechanism that powers this page.

> Rather than having a separate HTML file for every product, there is a single `product-details.html` file. When it loads, the JavaScript reads the `id` parameter from the URL using `URLSearchParams`, finds the matching product in the data array, and dynamically builds and renders the entire page content.

**[SCREEN: Point to the product image, title, description, rating, price]**

> You can see the full product image, detailed description, category badge, star rating, and price — all rendered dynamically.

**[SCREEN: Use the quantity selector, then click 'Add to Cart']**

> I can adjust the quantity using the plus and minus buttons, then click 'Add to Cart'. The item is immediately added to the cart — let me navigate back and show you the cart icon has updated.

**[SCREEN: Point to the cart icon in the navbar showing the item count badge]**

> See the red badge on the cart icon? That's showing the number of items currently in the cart — updated in real-time using LocalStorage and DOM manipulation."

---

### [3:10 – 3:40] SHOPPING CART

**[SCREEN: Click the cart icon or navigate to cart.html]**

> "Here's the **Shopping Cart page**. Every item added from any page in the application appears here.

**[SCREEN: Show cart items with images, names, prices, quantity controls]**

> Each item shows its image, name, unit price, and quantity controls. The increment and decrement buttons update the quantity, and the totals section on the right recalculates instantly.

**[SCREEN: Click '+' to increment a quantity — show the subtotal update]**

> Watch the subtotal and total update dynamically as I change the quantity...

**[SCREEN: Click the trash icon to remove an item]**

> I can also remove an item entirely using the remove button.

**[SCREEN: Refresh the browser page]**

> Here's the key feature — let me **refresh the page**...

**[SCREEN: Page reloads and cart data is still there]**

> The cart is still there. This is because all cart data is serialised to JSON and stored in the browser's LocalStorage. Refreshing the page, or even closing and reopening the browser, will not lose the cart contents. This was one of the most technically rewarding challenges to implement correctly.

**[SCREEN: Click 'Proceed to Checkout']**

> Let's proceed to checkout."

---

### [3:40 – 4:20] CHECKOUT PAGE & FORM VALIDATION

**[SCREEN: Checkout page loads, showing the order summary and the form]**

> "The **Checkout Page** shows the order summary on the right — pulled from LocalStorage — and the billing/shipping form on the left.

**[SCREEN: Try to submit the form without filling anything in]**

> Let me try submitting the form empty...

**[SCREEN: Validation error messages appear next to each field]**

> Every required field shows an error message. This validation is written in JavaScript — no HTML5 `required` attribute cheats. The validation checks: empty fields, minimum name length, valid email format using a regular expression, and phone number format.

**[SCREEN: Fill in invalid email like 'notanemail', show error]**

> If I enter an invalid email...

**[SCREEN: Email error message appears]**

> ...I get an immediate error. The validation triggers on the `blur` event, so it validates as you move between fields — giving real-time feedback rather than waiting for submission.

**[SCREEN: Fill in all fields correctly]**

> Let me fill in valid details...

**[SCREEN: Submit the form]**

> Submitting with valid data triggers the order confirmation...

**[SCREEN: Show the success confirmation message and cleared cart badge]**

> The cart is cleared from LocalStorage, the cart badge resets to zero, and the user sees a friendly order confirmation message. Clean and complete."

---

### [4:20 – 4:45] RESPONSIVE DESIGN

**[SCREEN: Open browser DevTools (F12) → Toggle Device Toolbar → Switch to iPhone 12 Pro view]**

> "Before I wrap up, let me quickly demonstrate the **responsive design**. I'll open DevTools and switch to a mobile view...

**[SCREEN: Show the mobile view of the Products Page]**

> The products drop to a single-column layout. The navigation bar collapses into a hamburger menu. Let me tap the menu...

**[SCREEN: Click the hamburger icon to open the mobile nav]**

> The navigation links slide in cleanly. This is Bootstrap's responsive navbar component, customised with our brand colours and typography.

**[SCREEN: Switch to tablet view — iPad — show 2-column product grid]**

> On a tablet, the grid expands to two columns. The layout adapts automatically across all common screen sizes.

**[SCREEN: Switch back to desktop view]**

> Back to desktop, four columns. The entire responsive behaviour is driven by Bootstrap's breakpoint system combined with custom media queries for the finer details."

---

### [4:45 – 5:00] CONCLUSION

**[SCREEN: Navigate back to the Home Page, let it sit as a clean background to the conclusion]**

> "And that's **LuxeCart** — a complete, professional e-commerce website built with pure front-end technology during my 4-week internship at QWT.

> The project taught me that building something real is fundamentally different from following a tutorial. It pushed me to solve actual engineering problems — cart persistence, data pipeline design, dynamic routing — and make real architectural decisions.

> I'm proud of what this project represents: not just code that works, but code that's thoughtful, organised, and built to a professional standard.

> Thank you so much for watching. If you have any questions, please don't hesitate to reach out. The code is available on my GitHub, and I'd love to get your feedback."

**[SCREEN: Fade out or cut to a title card: "LuxeCart | Built by [Your Name] | QWT Internship, June 2026"]**

---

## RECORDING TIPS

- **Pace yourself**: Speak slightly slower than you think you need to — narration sounds faster when you're nervous.
- **Pause at transitions**: Give 1–2 seconds of silence before moving to a new section for clean editing points.
- **Mouse movements**: Move the cursor slowly and deliberately. Fast cursor movements are disorienting in recordings.
- **Practice twice**: Do a full dry run before recording. The first take is always the warmup.
- **Edit tightly**: Cut any "um", "uh", or long pauses in post-production. A crisp 4:45 is better than a slow 5:15.

---

*Script prepared for LuxeCart Demo Video | QWT Internship Capstone | June 2026*
