# Interactive Map

An interactive map application built with HTML, CSS, JavaScript, and Leaflet.js that allows users to explore locations, search for places, and view detailed information about various points of interest.

## Features

- **Interactive Map**: Powered by Leaflet.js with OpenStreetMap tiles
- **Location Search**: Search for specific locations and places
- **Category Filtering**: Filter locations by type (restaurants, parks, museums, etc.)
- **Geolocation**: Find and display user's current location
- **Location Details**: Detailed modal views for each location
- **Responsive Sidebar**: Collapsible sidebar with location listings
- **Map Controls**: 
  - Zoom in/out buttons
  - Reset view to default position
  - Custom map markers
- **Mobile Responsive**: Optimized for mobile and desktop viewing

## Technologies Used

- **HTML5**: Semantic structure for map interface
- **CSS3**: Modern styling with responsive design and animations
- **JavaScript**: Interactive functionality and map integration
- **Leaflet.js**: Open-source JavaScript library for interactive maps
- **OpenStreetMap**: Free, editable map data

## File Structure

```
03-interactive-map/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript map functionality
└── README.md           # Project documentation
```

## Key Components

### Header
- Application branding
- Search input for locations
- "My Location" button for geolocation

### Sidebar
- Location categories filter dropdown
- Scrollable list of all locations
- Location cards with basic information
- Click to focus on map markers

### Map Container
- Interactive Leaflet map
- Custom markers for different location types
- Popup information on marker click
- Zoom and pan controls

### Location Modal
- Detailed information display
- High-quality images
- Contact information and hours
- Directions and additional details

## Getting Started

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Allow location access when prompted (optional)
4. Explore the map by clicking markers or using the sidebar

## How to Use

1. **Browse Locations**: Use the sidebar to see all available locations
2. **Filter by Category**: Select a category from the dropdown to filter locations
3. **Search**: Use the search bar to find specific places
4. **View Details**: Click on map markers or sidebar items for detailed information
5. **Navigate**: Use map controls to zoom and pan around the map
6. **Find Your Location**: Click "My Location" to center the map on your position

## Location Categories

- 🍽️ **Restaurants**: Dining establishments and cafes
- 🌳 **Parks**: Public parks and recreational areas
- 🏛️ **Museums**: Cultural institutions and galleries
- 🛍️ **Shopping**: Retail stores and shopping centers
- 🏛️ **Landmarks**: Historical sites and notable buildings

## Customization

### Adding New Locations
Modify the `locations` array in `script.js`:

```javascript
{
    id: 1,
    name: "Location Name",
    category: "restaurant",
    lat: 40.7128,
    lng: -74.0060,
    description: "Location description",
    image: "image-url.jpg",
    address: "123 Main St",
    phone: "+1-234-567-8900",
    website: "https://example.com"
}
```

### Styling
- Update colors and layout in `styles.css`
- Modify marker icons and map styling
- Customize modal appearance and animations

### Map Configuration
- Change default map center and zoom level
- Switch to different map tile providers
- Add custom map layers or overlays

## Dependencies

- **Leaflet.js**: v1.9.4 (loaded via CDN)
- **OpenStreetMap**: Map tiles and data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## API Requirements

- **Geolocation API**: For user location features (optional)
- **Leaflet.js CDN**: Internet connection required for map tiles

## Future Enhancements

- Real-time location data integration
- User-generated content and reviews
- Route planning and directions
- Offline map caching
- Advanced search with filters
- Location sharing functionality
- Integration with external APIs (Google Places, Yelp, etc.)