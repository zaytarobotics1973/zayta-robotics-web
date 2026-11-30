# ZAYTA website

This is a static website with no build step or framework. Keep `index.html`,
shared assets, and site-wide scripts at the website root. Use VS Code Live Server
from this folder to preview the site, or open `index.html` directly.

## Page structure

- `index.html` is the homepage.
- `pages/company/` contains the company profile and leadership pages.
- `pages/divisions/` contains the nine division pages.
- `pages/blog/` contains the blog and its articles.
- `pages/careers/`, `pages/legal/`, and `pages/projects/` contain careers,
  privacy, and project pages respectively.
- `pages/store/` contains the separate Courses & Books catalog. Course details
  are in `pages/store/courses/`, and book details are in
  `pages/store/books/`.
- `styles.css`, `script.js`, `images/`, `favicon/`, and the logo remain at the
  root; pages use depth-correct relative links to reach these shared resources.

## Updating Courses & Books

Edit `pages/store/products.js` to update book titles, authors, descriptions, summaries,
previews, notes, benefits, course prices, course copy, module lists, and images.
Add a book entry there and create a matching detail page under
`pages/store/books/` to publish another book. Courses are currently hidden behind
a launch-soon message; their product data and detail page files are retained for
when you are ready to launch them again.

The WhatsApp contact number is configured in the same file as digits only,
including the country code. Each Buy Now link pre-fills a message naming the
selected product. Payments and access are arranged manually; no payment gateway
or automatic delivery is configured.

The book title is set to TO WIN. Replace its cover and instructional placeholder
copy with the final book information before publishing. Course details are also
starter text and should be updated with the current syllabus, delivery format,
and package contents.

## Preview and deployment

Use VS Code Live Server from this folder to preview the site. Internal page and
asset links are relative to each page, so they also work if the repository root
is used as the local server root. Deploy this folder to Vercel; no build command
is needed. Vercel redirects preserve former top-level page URLs.
