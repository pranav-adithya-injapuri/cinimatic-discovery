# 🎬 Cinematic Discovery

A premium, interactive web application built with **React**, **Vite**, and **Vanilla CSS** that allows users to discover movies, filter by genres, search for titles, view detailed information (including trailers), and manage a personal watchlist.

---

## ✨ Features

- **Trending & Top Rated Carousel**: Smoothly displays the latest high-rated and trending movies.
- **Dynamic Search & Filtering**: Instant search and genre-based filtering of the TMDB catalog.
- **Detailed Movie Pages**: View backdrops, posters, ratings, release dates, full overviews, and official YouTube trailers in a modern modal.
- **Personal Watchlist**: Save your favorite movies to a persistent local watchlist.
- **Smooth Interaction**: Implemented using [Lenis](https://lenis.darkroom.engineering/) for state-of-the-art scroll performance and fluid micro-animations.
- **Secure Architecture**: API keys are managed using environment variables (never committed to Git) and fallback proxy configurations are configured for maximum reliability.

---

## 🛠️ Tech Stack

- **Frontend Core**: React 18 & Vite
- **Routing**: React Router DOM (v6)
- **Styling**: Modern CSS3 (featuring HSL palettes, glassmorphism, responsive grids, and keyframe animations)
- **Utilities**: 
  - `lenis` (Smooth scrolling)
  - `react-icons` (Fluid SVG icon sets)
  - `react-spinners` (Clean loading states)
  - `js-cookie` (Secure cookie storage for login/auth flow)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/pranav-adithya-injapuri/cinimatic-discovery.git
   cd cinimatic-discovery
   ```

2. **Install project dependencies:**
   ```bash
   npm install --prefix "Term end asssesment/term III react project/Cinematic_Discovery"
   ```

### Environment Setup 🔑

To communicate with the movie database, you will need a TMDB API Key.

1. Navigate to the project folder:
   ```bash
   cd "Term end asssesment/term III react project/Cinematic_Discovery"
   ```
2. Copy the `.env.example` file to create your own `.env` configuration:
   ```bash
   cp .env.example .env
   ```
3. Open the newly created `.env` file and replace the placeholder with your actual key:
   ```env
   VITE_TMDB_API_KEY=your_actual_tmdb_api_key_here
   ```
*(Note: `.env` is ignored by Git, ensuring your key is never pushed to public repositories).*

---

## 💻 Running the App

Run the development server from the root of the workspace:

```bash
npm run dev
```

The app will start running locally at: `http://localhost:5173/`

### Building for Production

To create an optimized production build, run:

```bash
npm run build
```
This builds the client assets inside the `dist` directory.
