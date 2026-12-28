# Bechedaw.com

**Community Buy & Sell Marketplace for Pre-Owned Goods**

Bechedaw.com is a role-based marketplace where people buy and sell pre-owned products. This repository is the Next.js website. The Express API lives in its own repository.

## Links

| | |
| :--- | :--- |
| Live site | https://beche-dew.vercel.app |
| Live API | https://beche-dew-api.vercel.app |
| Client repository | https://github.com/Raunak-1607/BecheDew |
| Server repository | https://github.com/Raunak-1607/BecheDew_API |

## Purpose

Buying and selling used goods in social media groups is risky. Sellers are not verified, search is poor, and payments are not protected. Bechedaw.com brings this into one place with approved sellers, moderated listings, secure online payment, reviews, and admin oversight.

## Test Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `ADD_ADMIN_EMAIL` | `ADD_ADMIN_PASSWORD` |
| Seller (approved) | `ADD_SELLER_EMAIL` | `ADD_SELLER_PASSWORD` |
| User (buyer) | `ADD_BUYER_EMAIL` | `ADD_BUYER_PASSWORD` |

**Test payment:** card `4242 4242 4242 4242`, any future expiry date, any CVC. No real money is charged.

## Key Features

### For everyone

- Home page with popular categories and featured listings
- Search by title and description
- Filters for category, price range, condition and location
- Sorting by newest, price and popularity, with pagination
- Listing details with photos, seller information and reviews
- Registration as a buyer or a seller, with image upload
- Animations with Motion, and a layout for phone, tablet and desktop

### User (buyer)

- Dashboard with total orders, total spent, wishlist count and recent activity
- Secure checkout with Stripe
- Order details with a timeline and a downloadable PDF receipt
- Mark an order as delivered after the seller ships it
- One review for each delivered order
- Wishlist that shows price drops
- Become a Seller application with NID upload and status tracking
- Profile management

### Seller

- A status page until an admin approves the account
- Dashboard with listings, orders, revenue and pending shipments
- Create, edit and delete listings
- Mark sales as shipped or delivered
- Buy products and follow purchases as a buyer
- Business profile management

### Admin

- Dashboard with platform totals, monthly summary and popular categories
- Approve or reject sellers and listings
- Ban users, promote buyers to sellers and suspend sellers
- Feature or remove listings
- Create, edit and delete categories
- View and filter orders, and issue refunds
- View all payment transactions
- Remove abusive reviews

### Bechedaw Assistant (AI)

- Chat assistant powered by Google Gemini
- Recommends only real listings from the database
- Answers questions about buying, selling, payments and reviews
- Every AI request goes through the API, so the key never reaches the browser

## Optional Features

- Wishlist with price-drop information
- PDF receipts for paid orders

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui, HeroUI
- **Authentication:** BetterAuth with the MongoDB adapter and JWT
- **Payment:** Stripe Checkout, through the API
- **Image hosting:** ImgBB

## npm Packages Used

| Package | Used for |
| :--- | :--- |
| `next`, `react`, `react-dom` | Website framework |
| `better-auth`, `@better-auth/mongo-adapter` | Login, sessions and JWT |
| `mongodb` | Database connection for BetterAuth |
| `tailwindcss`, `@tailwindcss/postcss`, `tw-animate-css` | Styling |
| `shadcn`, `@base-ui/react`, `class-variance-authority` | UI components |
| `@heroui/react`, `@heroui/styles` | Toast notifications |
| `motion` | Animations (Framer Motion) |
| `lucide-react` | Icons |
| `jspdf` | PDF receipts |
| `next-themes` | Theme provider |
| `typescript`, `eslint`, `prettier` | Development tools |

The full list is in `package.json`.

## Run on Your Computer

You need Node.js 20.9 or newer, a MongoDB database, and the API running on port 5000.

```bash
git clone https://github.com/Raunak-1607/BecheDew.git
cd BecheDew
npm install
npm run dev
```

Create a `.env` file before you start the site:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_secret
MONGODB_URI=your_mongodb_connection_string
DB_NAME=bechedew
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_key
```

Use the same database as the API. Open http://localhost:3000 in your browser.

## Scripts

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Starts the site for development |
| `npm run build` | Builds the site for production |
| `npm run start` | Runs the production build |
| `npm run typecheck` | Checks the types |

## Folder Structure

```text
app/           Pages and layouts
  (Auth)/      Login and register
  dashboard/   User, seller and admin dashboards
  listings/    Browse listings and listing details
  checkout/    Checkout and payment results
components/    Shared components
hooks/         Shared React hooks
lib/           Authentication, helpers and API calls
  actions/     Functions that call the API
types/         TypeScript types
```

## Author

**Raunak Biswas**

- GitHub: https://github.com/Raunak-1607
- LinkedIn: https://www.linkedin.com/in/raunak-biswas-622817420/
