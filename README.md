# QuickPick Storefront

Customer-facing e-commerce frontend for browsing products, managing a cart, applying coupons, placing orders, and tracking past purchases. This project is built with React and Vite and connects to a separate backend API running locally.

## Project Status

This is an older project snapshot from **October 2024**. The codebase is being published for reference/portfolio/archive purposes and may not reflect current production practices.

## Recommended Repository Name

`quickpick-storefront`

Other good options:

- `quickpick-customer-app`
- `quickpick-ecommerce-frontend`

## Overview

This repository contains the shopper experience for the QuickPick platform. Users log in, browse products, add items to the cart, apply coupons, submit delivery information, place orders, and review their order history.

The app is currently wired to a backend hosted at:

```text
https://localhost:7274
```

## Features

- User login with backend authentication
- Home page with category, brand, and offer discovery sections
- Product browsing with stock-aware add-to-cart actions
- Cart page with item removal
- Coupon application and coupon removal flow
- Checkout form with delivery details
- Order creation and order-item submission
- Order history / tracking page
- Shared global state through React context

## Tech Stack

- React 18
- Vite 5
- React Router DOM
- Axios
- ESLint

## Project Structure

```text
.
|-- public
|   `-- picture_ecommerce
|-- src
|   |-- assets
|   |-- components
|   |-- Context
|   `-- pages
|-- index.html
|-- package.json
`-- vite.config.js
```

## Main Routes

- `/` - login
- `/home` - storefront home
- `/products` - product listing
- `/cart` - shopping cart
- `/order` - checkout / place order
- `/verify` - verification page
- `/myOrders` - user order history

## Main Modules

- `Login`: authenticates against the backend and stores the token locally
- `StoreContext`: shared app state for auth, items, cart, coupons, categories, brands, and offers
- `Home`: discovery page for categories, brands, and promotional content
- `Products`: item listing page
- `Cart`: cart review, coupon handling, and checkout entry point
- `PlaceOrder`: delivery form and order submission
- `MyOrder`: customer order history view

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown by Vite in your terminal.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Backend Endpoints Used

The frontend calls API routes in these areas:

- `/api/Login`
- `/api/User`
- `/api/Item`
- `/api/Cart`
- `/api/Order`
- `/api/orderItem`
- `/api/Coupon`
- `/api/Category`
- `/api/Brand`
- `/api/Offer`

## Notes Before Publishing

- API URLs are hardcoded instead of using environment variables.
- Authentication state is stored in `localStorage`.
- This repo contains only the frontend, not the backend API.
- Some UI content is still static, including the displayed offer banners.
- The checkout flow submits orders directly to the backend but does not include a real payment integration.
- Several components still contain development-stage patterns and can benefit from cleanup before public release.

## Suggested GitHub Description

React + Vite storefront for QuickPick with login, product browsing, cart, coupons, checkout, and order tracking.
