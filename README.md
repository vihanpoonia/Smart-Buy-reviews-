# SmartBuy Reviews

A responsive, front-end demo project for an online shopping and product-review website. Built with plain HTML, CSS and JavaScript, so it runs directly in VS Code without installing packages.

## Features

- Responsive landing page and product cards
- Search products by name, category or feature
- Filter by category
- Sort by featured, rating and price
- Save products to a shortlist (saved in browser local storage)
- Open product detail/review dialogs
- Compare two or three products side by side
- Buying-guide cards that filter the product list
- Mobile navigation, empty states, and toast messages
- Basic SEO metadata and accessible labels

## Run in VS Code

### Option 1: Open directly
1. Extract `smartbuy-reviews.zip`.
2. Open the `smartbuy-reviews` folder in VS Code.
3. Open `index.html` in your browser.

### Option 2: Use Live Server (recommended)
1. Open VS Code.
2. Install the **Live Server** extension by Ritwick Dey if you do not already have it.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

No npm install, build step, API key, or database is needed.

## Project structure

```text
smartbuy-reviews/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    └── (reserved for images and other static assets)
```

## Customise the products

Open `app.js` and edit the `products` array near the top. Each product has:
- `id`, `name`, `category`
- `emoji`, `tone`, `badge`
- `price`, `rating`, `reviews`
- `description`, `features`, `specs`
- `pros`, `cons`, and `verdict`

The sample values are illustrative. Replace them with information you have verified before publishing.

## Important limitations

This is a static front-end demonstration:
- It does not connect to a retailer, payment provider, product database, or review service.
- Product prices, ratings, review counts and specifications are sample content, not live or verified data.
- Saved products use local storage in the current browser.
- There is no user account, admin dashboard, server-side search, or submission of real reviews.
- The site does not process purchases.

## Publishing

You can deploy the static files using GitHub Pages, Netlify, or another static-hosting provider. Before publishing, update the page title/description, verify all claims, add your own product images and review methodology, and provide appropriate privacy/contact information if you add data collection.


## SEO files added

- `sitemap.xml` lists the homepage and the wireless-headphones guide.
- `robots.txt` allows crawling and points crawlers to the sitemap.
- The homepage includes canonical, Open Graph, Twitter Card, Organization and WebSite metadata.
- `guides/wireless-headphones.html` is a standalone buying-guide article with breadcrumb navigation, canonical/social metadata and Article JSON-LD.
- `assets/og-smartbuy.svg` is the social sharing preview image.

After deploying, verify these public URLs:
- `https://smart-buy-reviews-e5np.vercel.app/robots.txt`
- `https://smart-buy-reviews-e5np.vercel.app/sitemap.xml`
- `https://smart-buy-reviews-e5np.vercel.app/guides/wireless-headphones.html`

Then submit the sitemap in Google Search Console and test the homepage and article structured data. A feature being present in source code does not guarantee that Google has crawled or indexed it yet.
