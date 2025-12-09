# Kedame — Frontend (Phase 2)

A modern, elegant e-commerce frontend built with React, Vite, Tailwind CSS, and React Router.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher recommended)
- Backend server running on `http://localhost:3000` (Part 1)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173` (or the port Vite assigns).

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── api.js                 # Axios client with baseURL and error interceptor
├── main.jsx              # React entry point
├── App.jsx               # Main app component with React Router setup
├── index.css             # Global styles with Tailwind and dark mode support
├── components/
│   ├── ProductCard.jsx   # Product card component (clickable, links to detail)
│   ├── DarkModeToggle.jsx # Dark mode toggle with localStorage persistence
│   └── Header.jsx        # Header with brand, cart placeholder, dark mode toggle
└── pages/
    ├── Home.jsx          # Home page with hero section and products grid
    └── ProductDetail.jsx # Product detail page with full product info
```

## 🧪 Manual Testing

### 1. Test API Connection

Open browser console and run:

```javascript
// Should return array of products
fetch("http://localhost:3000/products")
  .then((r) => r.json())
  .then(console.log);
```

### 2. Test Routes

- Visit `http://localhost:5173/` → Should show home page with products grid
- Click any product card → Should navigate to `/product/:id`
- Click "Back to Catalog" → Should return to home page
- Test dark mode toggle → Should persist across page refreshes

### 3. Test Responsive Design

- Resize browser window
- Products grid should show:
  - 1 column on mobile (< 640px)
  - 2 columns on tablet (640px - 1024px)
  - 4 columns on desktop (> 1024px)

### 4. Test Error States

- Stop backend server → Home page should show error message
- Visit `/product/999` (non-existent ID) → Should show "Product Not Found"

## 🔧 Troubleshooting

### CORS Errors

If you see CORS errors in the console:

- Ensure backend has CORS enabled for `http://localhost:5173`
- Check backend CORS configuration allows the frontend origin

### baseURL Mismatch

If API calls fail:

- Verify backend is running on `http://localhost:3000`
- Check `src/api.js` has correct `baseURL`
- Test backend directly: `curl http://localhost:3000/products`

### Dark Mode Not Persisting

- Check browser localStorage: `localStorage.getItem('darkMode')`
- Clear localStorage if needed: `localStorage.clear()`

### Products Not Loading

- Verify backend `/products` endpoint returns data
- Check browser Network tab for failed requests
- Ensure backend response format matches expected structure:
  ```json
  [
    {
      "id": 1,
      "title": "Product Name",
      "description": "Product description",
      "price": 29.99,
      "image": "https://...",
      "stock": 10,
      "rating": 4.5
    }
  ]
  ```

## 🎨 Styling

- **Brand Color**: `#628141` (dark green)
- **Tailwind CSS**: v4 with Vite plugin (`@tailwindcss/vite`)
- **Dark Mode**: Toggle in header, persists in localStorage
- **Responsive**: Mobile-first design with breakpoints

## 📝 Features Implemented

✅ Product listing page with grid layout  
✅ Product detail page with full information  
✅ Dark mode toggle with persistence  
✅ Loading states (skeleton loaders)  
✅ Error states with retry functionality  
✅ Responsive design (1/2/4 column grid)  
✅ Accessible markup (ARIA labels, keyboard navigation)  
✅ Image fallbacks (placeholder on error)  
✅ Price formatting  
✅ Stock status display  
✅ Rating badges

## 🚧 Next: Part 3 — CartContext

The following features are planned for Part 3:

- [ ] **CartContext**: Global cart state management
- [ ] **Add to Cart**: Functional "Add to Cart" button
- [ ] **Cart Page**: View cart items, quantities, totals
- [ ] **localStorage Persistence**: Save cart to localStorage
- [ ] **Cart Icon Badge**: Show item count in header
- [ ] **Quantity Controls**: Increase/decrease item quantities
- [ ] **Remove Items**: Remove items from cart
- [ ] **Checkout Flow**: Basic checkout process (Part 4)

### TODO in Code

- `src/pages/ProductDetail.jsx` line ~80: `handleAddToCart` function needs CartContext integration
- `src/components/Header.jsx` line ~30: Cart icon needs to show item count and link to cart page

## 🛠️ Tech Stack

- **React 19** — UI library
- **Vite** — Build tool and dev server
- **Tailwind CSS v4** — Utility-first CSS framework
- **React Router v6** — Client-side routing
- **Axios** — HTTP client

## 📄 License

MIT
