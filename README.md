# Travel Map App 🌍

A modern web application showcasing travel destinations with an interactive map and traffic heatmap visualization.

## Features

✨ **Interactive Map** - Explore 10 major travel destinations worldwide
🔥 **Traffic Heatmap** - Visualize crowded areas and population density
📍 **Place Details** - Click on any marker to see detailed information
🎨 **Modern UI** - Beautiful gradient design with responsive layout
🚗 **Traffic Information** - Real-time traffic level indicators
👥 **Population Density** - See how crowded each location is

## Destinations Included

1. **Paris, France** - The City of Light
2. **Tokyo, Japan** - Modern meets Traditional
3. **New York City, USA** - The City That Never Sleeps
4. **Bangkok, Thailand** - Vibrant Street Life
5. **Mumbai, India** - Bollywood Hub
6. **London, UK** - Royal Heritage
7. **Rome, Italy** - The Eternal City
8. **Singapore** - Garden City
9. **Dubai, UAE** - Desert Metropolis
10. **Amsterdam, Netherlands** - Canal City

## Technologies Used

- **React 18** - UI Framework
- **Vite** - Build tool and dev server
- **Leaflet** - Interactive map library
- **OpenStreetMap** - Map tiles
- **Modern CSS3** - Styling and animations

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. Open the application in your browser (defaults to http://localhost:5173)
2. Use the **🔥 Toggle Traffic Heatmap** button to show/hide the heatmap
3. Click on any marker to see place details in the sidebar
4. The heatmap uses color intensity to show population density:
   - 🔴 Red = Extreme crowd/traffic
   - 🟠 Orange = High crowd/traffic
   - 🟡 Yellow = Moderate crowd/traffic

## Project Structure

```
travel-map-app/
├── src/
│   ├── components/
│   │   ├── MapComponent.jsx    # Main map component
│   │   └── MapComponent.css    # Map styles
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # App styles
│   ├── index.css               # Global styles
│   └── main.jsx                # Entry point
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## Features Breakdown

### Interactive Map
- Pan and zoom the map freely
- Click on any location marker
- See popup information on hover
- Responsive design for all screen sizes

### Heatmap Visualization
- Toggle heatmap on/off with the button
- Color-coded intensity levels
- Based on population density data
- Real-time updates

### Sidebar Information
- Detailed place information
- Traffic level indicators
- Population density metrics
- Geographic coordinates

## Customization

### Add New Destinations

Edit `src/components/MapComponent.jsx` and add to the `PLACES` array:

```javascript
{
  id: 11,
  name: 'Your City, Country',
  lat: 0.0000,
  lng: 0.0000,
  description: 'Description here',
  trafficLevel: 'Heavy',
  density: 'Very High'
}
```

### Change Map Theme

In `MapComponent.jsx`, modify the tile layer URL:

```javascript
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  // Change this URL for different map themes
})
```

## Color Legend

- 🔴 **Extreme** (#ff1744) - Highest density/traffic
- 🟠 **Very High** (#ff5252) - High density/traffic
- 🟡 **High** (#ff9100) - Medium-high density/traffic
- 🟠 **Moderate** (#ffc400) - Medium density/traffic

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT

## Contributing

Feel free to fork, modify, and enhance this project!

---

**Made with ❤️ for travel enthusiasts and map lovers**
