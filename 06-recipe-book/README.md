# Recipe Book

A comprehensive digital cookbook application built with HTML, CSS, and JavaScript for managing, organizing, and discovering recipes with an intuitive user interface.

## Features

- **Recipe Management**:
  - Add new recipes with detailed information
  - Edit existing recipes
  - Delete unwanted recipes
  - Favorite recipes for quick access
- **Advanced Search & Filtering**:
  - Search by recipe name or ingredients
  - Filter by category (breakfast, lunch, dinner, etc.)
  - Filter by difficulty level (easy, medium, hard)
  - Filter by cooking time
- **Recipe Organization**:
  - Multiple view modes (grid and list)
  - Category-based organization
  - Favorites collection
  - Recipe statistics dashboard
- **Detailed Recipe View**:
  - Complete ingredient lists
  - Step-by-step instructions
  - Recipe metadata (time, difficulty, category)
  - High-quality recipe images
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## Technologies Used

- **HTML5**: Semantic structure for recipe management
- **CSS3**: Modern styling with Grid/Flexbox and responsive design
- **JavaScript**: Recipe CRUD operations and user interaction
- **Local Storage**: Persistent recipe data storage

## File Structure

```
06-recipe-book/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript recipe functionality
└── README.md           # Project documentation
```

## Key Components

### Header
- Application branding and logo
- Global search functionality
- "Add Recipe" button for quick access

### Sidebar Filters
- **Category Filter**: Filter recipes by meal type
- **Difficulty Filter**: Filter by cooking complexity
- **Time Filter**: Filter by cooking duration
- **Statistics Panel**: Display recipe counts and favorites

### Main Recipe Area
- **View Controls**: Toggle between grid and list views
- **Recipe Cards**: Visual recipe previews with key information
- **Empty State**: Helpful message when no recipes are found

### Recipe Forms
- **Add Recipe Modal**: Comprehensive form for new recipes
- **Edit Recipe Modal**: Modify existing recipe details
- **Form Validation**: Ensure required fields are completed

### Recipe Detail View
- **Full Recipe Display**: Complete recipe information
- **Action Buttons**: Favorite, edit, delete, and share options
- **Ingredient List**: Organized ingredient display
- **Instructions**: Step-by-step cooking directions

## Getting Started

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Start adding your favorite recipes
4. Use filters and search to organize your collection

## How to Use

### Adding Recipes
1. Click "Add Recipe" button
2. Fill in recipe details:
   - Name and category
   - Difficulty and cooking time
   - Recipe image URL
   - Description
   - Ingredients list
   - Step-by-step instructions
3. Click "Save Recipe" to add to your collection

### Managing Recipes
- **View Recipe**: Click on any recipe card for full details
- **Edit Recipe**: Click the edit button in recipe detail view
- **Delete Recipe**: Click the delete button (with confirmation)
- **Favorite Recipe**: Click the heart icon to add to favorites

### Organizing Recipes
- **Search**: Use the search bar to find recipes by name or ingredients
- **Filter by Category**: Select meal type from dropdown
- **Filter by Difficulty**: Choose complexity level
- **Filter by Time**: Select cooking duration range
- **View Modes**: Switch between grid and list layouts

## Recipe Categories

- 🍳 **Breakfast**: Morning meals and brunch items
- 🥗 **Lunch**: Midday meals and light dishes
- 🍽️ **Dinner**: Evening meals and main courses
- 🍰 **Dessert**: Sweet treats and desserts
- 🥨 **Snack**: Quick bites and appetizers
- 🥤 **Beverage**: Drinks and smoothies

## Difficulty Levels

- **Easy**: Simple recipes with basic techniques
- **Medium**: Moderate complexity with some advanced techniques
- **Hard**: Complex recipes requiring advanced skills

## Data Structure

### Recipe Object
```javascript
{
    id: unique_id,
    name: "Recipe Name",
    category: "dinner",
    difficulty: "medium",
    cookingTime: 45,
    image: "image_url",
    description: "Recipe description",
    ingredients: ["ingredient 1", "ingredient 2"],
    instructions: ["step 1", "step 2"],
    isFavorite: false,
    dateAdded: timestamp
}
```

## Customization

### Adding New Categories
Modify the category options in both HTML and JavaScript:

```javascript
const categories = [
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'custom', label: 'Custom Category' }
];
```

### Styling Customization
- Update colors and themes in `styles.css`
- Modify card layouts and spacing
- Customize modal appearances
- Change typography and icons

### Feature Extensions
- Add nutrition information fields
- Implement recipe rating system
- Add cooking timer functionality
- Create meal planning features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Data Persistence

- Uses browser's localStorage for data persistence
- Automatic save on recipe creation/modification
- Data survives browser sessions
- Export/import functionality can be added

## Future Enhancements

- Recipe sharing and social features
- Meal planning and shopping lists
- Nutrition calculation and tracking
- Recipe scaling and unit conversion
- Photo upload and management
- Recipe import from URLs
- Print-friendly recipe formats
- Offline functionality with service workers
- Recipe recommendations based on preferences
- Integration with grocery delivery services