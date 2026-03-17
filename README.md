# Morocco Fan Guide 2030

A comprehensive guide for World Cup fans visiting Morocco in 2030. Built with React, Vite, and modern web technologies.

## Features

- **🏠 Dynamic Home Page**: Rotating background images showcasing Morocco's hotels, football stadiums, cuisine, medina, and mountains
- **⚽ Matches Page**: Live football match schedules with filtering and detailed match information
- **🗺️ Interactive Map**: Morocco stadium locations with detailed venue information
- **🏨 Hotels Page**: Luxury accommodations across Morocco with advanced filtering
- **🍽️ Restaurants Page**: Fine dining experiences with cuisine types and price ranges

## Tech Stack

- **Frontend**: React 19.2.4 with React Router 7.13.1
- **Build Tool**: Vite 8.0.0
- **Styling**: CSS Modules
- **API Integration**: Axios for data fetching
- **Maps**: Leaflet with OpenStreetMap tiles
- **Images**: Unsplash API for dynamic backgrounds

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Set up Unsplash API for dynamic home page images:
   - Get a free API key from [Unsplash Developers](https://unsplash.com/developers)
   - Create a `.env` file in the root directory
   - Add: `VITE_UNSPLASH_ACCESS_KEY=your_api_key_here`
4. Start the development server:
   ```bash
   npm run dev
   ```

## Pages

- **Home** (`/`): Dynamic rotating background images with Morocco themes
- **Matches** (`/matches`): Football match schedules and results
- **Map** (`/map`): Interactive map of Morocco stadiums
- **Hotels** (`/hotels`): Hotel listings with filtering
- **Restaurants** (`/restaurants`): Restaurant listings with cuisine types

## API Integration

The app integrates with:
- **SportMonks Football API**: For match data (with mock data fallback)
- **Unsplash API**: For dynamic background images (optional)
- **OpenStreetMap**: For map tiles

## Development

Built with modern React patterns including:
- Functional components with hooks
- CSS Modules for scoped styling
- Responsive design for mobile and desktop
- Error handling and loading states
- Clean component architecture
