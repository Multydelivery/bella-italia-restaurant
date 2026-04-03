# 🍝 Bella Italia Restaurant

A modern, fully responsive Italian restaurant website showcasing authentic cuisine, featuring an interactive menu, online reservations, and elegant design.

![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwind-css)

## ✨ Features

- **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- **Interactive Menu** - Complete Italian menu with appetizers, pasta, pizza, mains, and desserts
- **Online Reservations** - Functional booking form with validation
- **About Section** - Restaurant story, team profiles, and philosophy
- **Contact Page** - Location, hours, and contact information
- **Modern UI/UX** - Clean, professional design with smooth animations
- **High-Quality Images** - Beautiful food photography from Unsplash
- **SEO Optimized** - Metadata configured for search engines

## 🚀 Tech Stack

- **Framework:** Next.js 16.2 (App Router)
- **UI Library:** React 19.2
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Playfair Display (headings) & Inter (body text)
- **Deployment:** Vercel-ready

## 📁 Project Structure

```
bella-italia-restaurant/
├── app/
│   ├── components/
│   │   ├── Header.tsx       # Navigation bar
│   │   └── Footer.tsx       # Footer with links & info
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── contact/
│   │   └── page.tsx         # Contact & reservation form
│   ├── menu/
│   │   └── page.tsx         # Full menu
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── public/                  # Static assets
└── package.json
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/bella-italia-restaurant.git
   cd bella-italia-restaurant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/bella-italia-restaurant)

1. Push code to GitHub
2. Import project to Vercel
3. Vercel auto-detects Next.js configuration
4. Deploy!

## 📄 Pages

- **Home** (`/`) - Hero section, featured dishes, about preview, call-to-action
- **Menu** (`/menu`) - Complete categorized menu with prices
- **About** (`/about`) - Restaurant history, team members, philosophy
- **Contact** (`/contact`) - Location, hours, reservation form

## 🎨 Design Features

- Elegant color scheme (red, white, gray)
- Custom typography hierarchy
- Smooth hover effects and transitions
- Card-based layouts
- Mobile-first responsive design
- Accessible navigation with hamburger menu

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Created as a portfolio project to demonstrate modern web development skills.

## 🙏 Acknowledgments

- Food images from [Unsplash](https://unsplash.com)
- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)

---

**Note:** This is a demonstration project. For a production restaurant website, you would need to integrate a real reservation system, payment processing, and backend API.
