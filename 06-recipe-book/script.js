// Recipe Book Application
class RecipeBook {
    constructor() {
        this.recipes = [];
        this.filteredRecipes = [];
        this.currentEditingId = null;
        this.currentView = 'grid';
        
        this.initializeElements();
        this.loadRecipesFromStorage();
        this.setupEventListeners();
        this.displayRecipes();
        this.updateStats();
        this.addSampleRecipes();
    }

    initializeElements() {
        // Search and filters
        this.searchInput = document.getElementById('searchInput');
        this.categoryFilter = document.getElementById('categoryFilter');
        this.difficultyFilter = document.getElementById('difficultyFilter');
        this.timeFilter = document.getElementById('timeFilter');
        
        // View controls
        this.gridViewBtn = document.getElementById('gridViewBtn');
        this.listViewBtn = document.getElementById('listViewBtn');
        this.recipesContainer = document.getElementById('recipesContainer');
        this.sectionTitle = document.getElementById('sectionTitle');
        
        // Stats
        this.totalRecipes = document.getElementById('totalRecipes');
        this.totalCategories = document.getElementById('totalCategories');
        this.totalFavorites = document.getElementById('totalFavorites');
        
        // Modals
        this.recipeModal = document.getElementById('recipeModal');
        this.recipeDetailModal = document.getElementById('recipeDetailModal');
        this.recipeForm = document.getElementById('recipeForm');
        
        // No recipes message
        this.noRecipesMessage = document.getElementById('noRecipesMessage');
    }

    setupEventListeners() {
        // Add recipe button
        document.getElementById('addRecipeBtn').addEventListener('click', () => {
            this.showAddRecipeModal();
        });

        document.querySelector('.add-first-recipe-btn').addEventListener('click', () => {
            this.showAddRecipeModal();
        });

        // Search functionality
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.filterRecipes();
        });

        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.filterRecipes();
            }
        });

        this.searchInput.addEventListener('input', () => {
            this.filterRecipes();
        });

        // Filter controls
        this.categoryFilter.addEventListener('change', () => this.filterRecipes());
        this.difficultyFilter.addEventListener('change', () => this.filterRecipes());
        this.timeFilter.addEventListener('change', () => this.filterRecipes());

        // View controls
        this.gridViewBtn.addEventListener('click', () => this.setView('grid'));
        this.listViewBtn.addEventListener('click', () => this.setView('list'));

        // Recipe form
        this.recipeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveRecipe();
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.hideRecipeModal();
        });

        // Modal close buttons
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                modal.style.display = 'none';
            });
        });

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });

        // Recipe detail modal buttons
        document.getElementById('favoriteBtn').addEventListener('click', () => {
            this.toggleFavorite();
        });

        document.getElementById('editRecipeBtn').addEventListener('click', () => {
            this.editCurrentRecipe();
        });

        document.getElementById('deleteRecipeBtn').addEventListener('click', () => {
            this.deleteCurrentRecipe();
        });
    }

    addSampleRecipes() {
        // Add sample recipes if no recipes exist
        if (this.recipes.length === 0) {
            const sampleRecipes = [
                {
                    id: Date.now() + 1,
                    name: "Classic Pancakes",
                    category: "breakfast",
                    difficulty: "easy",
                    cookingTime: 20,
                    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
                    description: "Fluffy and delicious pancakes perfect for weekend mornings.",
                    ingredients: "• 2 cups all-purpose flour\n• 2 tablespoons sugar\n• 2 teaspoons baking powder\n• 1 teaspoon salt\n• 2 eggs\n• 1¾ cups milk\n• ¼ cup melted butter",
                    instructions: "1. Mix dry ingredients in a large bowl\n2. In another bowl, whisk eggs, milk, and melted butter\n3. Combine wet and dry ingredients until just mixed\n4. Heat griddle over medium heat\n5. Pour ¼ cup batter for each pancake\n6. Cook until bubbles form, then flip\n7. Cook until golden brown",
                    isFavorite: false,
                    dateCreated: new Date().toISOString(),
                    rating: 4.8,
                    servings: 4,
                    tags: ["breakfast", "easy", "family-friendly"]
                },
                {
                    id: Date.now() + 4,
                    name: "Avocado Toast Supreme",
                    category: "breakfast",
                    difficulty: "easy",
                    cookingTime: 10,
                    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop",
                    description: "Elevated avocado toast with poached egg and everything seasoning.",
                    ingredients: "• 2 slices sourdough bread\n• 1 ripe avocado\n• 2 eggs\n• 1 tbsp white vinegar\n• Everything bagel seasoning\n• Cherry tomatoes\n• Microgreens\n• Olive oil\n• Salt and pepper",
                    instructions: "1. Toast bread until golden\n2. Mash avocado with salt and pepper\n3. Bring water to boil, add vinegar\n4. Poach eggs for 3-4 minutes\n5. Spread avocado on toast\n6. Top with poached egg\n7. Garnish with tomatoes, microgreens, and seasoning",
                    isFavorite: true,
                    dateCreated: new Date().toISOString(),
                    rating: 4.6,
                    servings: 2,
                    tags: ["healthy", "quick", "vegetarian"]
                },
                {
                    id: Date.now() + 5,
                    name: "Mediterranean Quinoa Bowl",
                    category: "lunch",
                    difficulty: "medium",
                    cookingTime: 35,
                    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
                    description: "Nutritious quinoa bowl with Mediterranean flavors and fresh vegetables.",
                    ingredients: "• 1 cup quinoa\n• 1 cucumber, diced\n• 1 cup cherry tomatoes\n• ½ red onion, sliced\n• ½ cup kalamata olives\n• ½ cup feta cheese\n• ¼ cup olive oil\n• 2 tbsp lemon juice\n• 2 tbsp fresh herbs\n• Salt and pepper",
                    instructions: "1. Cook quinoa according to package directions\n2. Let quinoa cool completely\n3. Dice cucumber and halve tomatoes\n4. Slice red onion thinly\n5. Whisk olive oil, lemon juice, salt, and pepper\n6. Combine all ingredients\n7. Top with feta and herbs\n8. Chill for 30 minutes before serving",
                    isFavorite: false,
                    dateCreated: new Date().toISOString(),
                    rating: 4.7,
                    servings: 4,
                    tags: ["healthy", "mediterranean", "gluten-free"]
                },
                {
                    id: Date.now() + 6,
                    name: "Beef Tacos with Homemade Salsa",
                    category: "dinner",
                    difficulty: "medium",
                    cookingTime: 45,
                    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
                    description: "Authentic beef tacos with fresh homemade salsa and all the fixings.",
                    ingredients: "• 1 lb ground beef\n• 8 corn tortillas\n• 2 tomatoes, diced\n• 1 onion, diced\n• 2 jalapeños\n• ¼ cup cilantro\n• 2 limes\n• 1 tsp cumin\n• 1 tsp chili powder\n• Lettuce, cheese, sour cream",
                    instructions: "1. Brown ground beef with spices\n2. Make salsa with tomatoes, onion, jalapeños\n3. Add lime juice and cilantro to salsa\n4. Warm tortillas in dry pan\n5. Assemble tacos with beef\n6. Top with salsa and fixings\n7. Serve with lime wedges",
                    isFavorite: true,
                    dateCreated: new Date().toISOString(),
                    rating: 4.9,
                    servings: 4,
                    tags: ["mexican", "spicy", "family-dinner"]
                },
                {
                    id: Date.now() + 7,
                    name: "Chocolate Lava Cake",
                    category: "dessert",
                    difficulty: "hard",
                    cookingTime: 25,
                    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
                    description: "Decadent individual chocolate cakes with molten centers.",
                    ingredients: "• 4 oz dark chocolate\n• 4 tbsp butter\n• 2 eggs\n• 2 egg yolks\n• ¼ cup sugar\n• 2 tbsp flour\n• Butter for ramekins\n• Cocoa powder\n• Vanilla ice cream",
                    instructions: "1. Preheat oven to 425°F\n2. Melt chocolate and butter\n3. Whisk eggs, yolks, and sugar\n4. Combine chocolate mixture with eggs\n5. Fold in flour\n6. Butter and dust ramekins\n7. Fill ramekins with batter\n8. Bake 12-14 minutes\n9. Serve immediately with ice cream",
                    isFavorite: false,
                    dateCreated: new Date().toISOString(),
                    rating: 4.8,
                    servings: 4,
                    tags: ["chocolate", "dessert", "romantic"]
                },
                {
                    id: Date.now() + 8,
                    name: "Green Smoothie Bowl",
                    category: "breakfast",
                    difficulty: "easy",
                    cookingTime: 5,
                    image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop",
                    description: "Nutritious and Instagram-worthy smoothie bowl packed with superfoods.",
                    ingredients: "• 1 frozen banana\n• 1 cup spinach\n• ½ avocado\n• 1 cup almond milk\n• 1 tbsp chia seeds\n• 1 tbsp honey\n• Granola\n• Fresh berries\n• Coconut flakes",
                    instructions: "1. Blend banana, spinach, avocado, and milk\n2. Add chia seeds and honey\n3. Blend until smooth and thick\n4. Pour into bowl\n5. Top with granola in rows\n6. Add fresh berries\n7. Sprinkle coconut flakes\n8. Serve immediately",
                    isFavorite: true,
                    dateCreated: new Date().toISOString(),
                    rating: 4.5,
                    servings: 1,
                    tags: ["healthy", "vegan", "superfood"]
                },
                {
                    id: Date.now() + 2,
                    name: "Spaghetti Carbonara",
                    category: "dinner",
                    difficulty: "medium",
                    cookingTime: 25,
                    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
                    description: "Creamy Italian pasta dish with eggs, cheese, and pancetta.",
                    ingredients: "• 400g spaghetti\n• 200g pancetta or guanciale\n• 4 large eggs\n• 100g Pecorino Romano cheese\n• Black pepper\n• Salt",
                    instructions: "1. Cook spaghetti in salted boiling water\n2. Fry pancetta until crispy\n3. Whisk eggs with grated cheese and pepper\n4. Drain pasta, reserving pasta water\n5. Mix hot pasta with pancetta\n6. Remove from heat, add egg mixture\n7. Toss quickly, adding pasta water if needed\n8. Serve immediately with extra cheese",
                    isFavorite: true,
                    dateCreated: new Date().toISOString()
                },
                {
                    id: Date.now() + 3,
                    name: "Chocolate Chip Cookies",
                    category: "dessert",
                    difficulty: "easy",
                    cookingTime: 30,
                    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
                    description: "Classic homemade chocolate chip cookies that are crispy outside and chewy inside.",
                    ingredients: "• 2¼ cups all-purpose flour\n• 1 tsp baking soda\n• 1 tsp salt\n• 1 cup butter, softened\n• ¾ cup granulated sugar\n• ¾ cup brown sugar\n• 2 large eggs\n• 2 tsp vanilla extract\n• 2 cups chocolate chips",
                    instructions: "1. Preheat oven to 375°F (190°C)\n2. Mix flour, baking soda, and salt in a bowl\n3. Cream butter and sugars until fluffy\n4. Beat in eggs and vanilla\n5. Gradually add flour mixture\n6. Stir in chocolate chips\n7. Drop rounded tablespoons on ungreased baking sheets\n8. Bake 9-11 minutes until golden brown\n9. Cool on baking sheet for 2 minutes",
                    isFavorite: false,
                    dateCreated: new Date().toISOString()
                }
            ];

            sampleRecipes.forEach(recipe => {
                this.recipes.push(recipe);
            });
            
            this.saveRecipesToStorage();
            this.displayRecipes();
            this.updateStats();
        }
    }

    showAddRecipeModal() {
        this.currentEditingId = null;
        document.getElementById('modalTitle').textContent = 'Add New Recipe';
        this.recipeForm.reset();
        this.recipeModal.style.display = 'block';
    }

    showEditRecipeModal(recipe) {
        this.currentEditingId = recipe.id;
        document.getElementById('modalTitle').textContent = 'Edit Recipe';
        
        // Populate form with recipe data
        document.getElementById('recipeName').value = recipe.name;
        document.getElementById('recipeCategory').value = recipe.category;
        document.getElementById('recipeDifficulty').value = recipe.difficulty;
        document.getElementById('cookingTime').value = recipe.cookingTime;
        document.getElementById('recipeImage').value = recipe.image || '';
        document.getElementById('recipeDescription').value = recipe.description || '';
        document.getElementById('recipeIngredients').value = recipe.ingredients;
        document.getElementById('recipeInstructions').value = recipe.instructions;
        
        this.recipeModal.style.display = 'block';
    }

    hideRecipeModal() {
        this.recipeModal.style.display = 'none';
        this.currentEditingId = null;
    }

    saveRecipe() {
        const formData = new FormData(this.recipeForm);
        const recipeData = {
            name: document.getElementById('recipeName').value.trim(),
            category: document.getElementById('recipeCategory').value,
            difficulty: document.getElementById('recipeDifficulty').value,
            cookingTime: parseInt(document.getElementById('cookingTime').value),
            image: document.getElementById('recipeImage').value.trim(),
            description: document.getElementById('recipeDescription').value.trim(),
            ingredients: document.getElementById('recipeIngredients').value.trim(),
            instructions: document.getElementById('recipeInstructions').value.trim()
        };

        // Validation
        if (!recipeData.name || !recipeData.category || !recipeData.difficulty || 
            !recipeData.cookingTime || !recipeData.ingredients || !recipeData.instructions) {
            alert('Please fill in all required fields.');
            return;
        }

        if (this.currentEditingId) {
            // Edit existing recipe
            const recipeIndex = this.recipes.findIndex(r => r.id === this.currentEditingId);
            if (recipeIndex !== -1) {
                this.recipes[recipeIndex] = {
                    ...this.recipes[recipeIndex],
                    ...recipeData,
                    dateModified: new Date().toISOString()
                };
            }
        } else {
            // Add new recipe
            const newRecipe = {
                id: Date.now(),
                ...recipeData,
                isFavorite: false,
                dateCreated: new Date().toISOString()
            };
            this.recipes.push(newRecipe);
        }

        this.saveRecipesToStorage();
        this.displayRecipes();
        this.updateStats();
        this.hideRecipeModal();
        
        // Show success message
        this.showNotification(this.currentEditingId ? 'Recipe updated successfully!' : 'Recipe added successfully!');
    }

    deleteRecipe(recipeId) {
        if (confirm('Are you sure you want to delete this recipe?')) {
            this.recipes = this.recipes.filter(recipe => recipe.id !== recipeId);
            this.saveRecipesToStorage();
            this.displayRecipes();
            this.updateStats();
            this.recipeDetailModal.style.display = 'none';
            this.showNotification('Recipe deleted successfully!');
        }
    }

    toggleFavorite(recipeId = null) {
        const id = recipeId || this.currentViewingRecipe?.id;
        if (!id) return;

        const recipe = this.recipes.find(r => r.id === id);
        if (recipe) {
            recipe.isFavorite = !recipe.isFavorite;
            this.saveRecipesToStorage();
            this.displayRecipes();
            this.updateStats();
            
            // Update favorite button in detail modal
            if (this.currentViewingRecipe?.id === id) {
                const favoriteBtn = document.getElementById('favoriteBtn');
                favoriteBtn.textContent = recipe.isFavorite ? '♥' : '♡';
                favoriteBtn.classList.toggle('active', recipe.isFavorite);
            }
        }
    }

    showRecipeDetail(recipe) {
        this.currentViewingRecipe = recipe;
        
        document.getElementById('detailRecipeName').textContent = recipe.name;
        document.getElementById('detailCategory').textContent = this.formatCategory(recipe.category);
        document.getElementById('detailDifficulty').textContent = this.formatDifficulty(recipe.difficulty);
        document.getElementById('detailTime').textContent = `${recipe.cookingTime} min`;
        document.getElementById('detailDescription').textContent = recipe.description || 'No description available.';
        
        // Set image
        const imageElement = document.getElementById('detailRecipeImage');
        if (recipe.image) {
            imageElement.src = recipe.image;
            imageElement.style.display = 'block';
        } else {
            imageElement.style.display = 'none';
        }
        
        // Set ingredients
        const ingredientsList = document.getElementById('detailIngredients');
        ingredientsList.innerHTML = '';
        recipe.ingredients.split('\n').forEach(ingredient => {
            if (ingredient.trim()) {
                const li = document.createElement('li');
                li.textContent = ingredient.replace(/^[•\-\*]\s*/, '');
                ingredientsList.appendChild(li);
            }
        });
        
        // Set instructions
        const instructionsList = document.getElementById('detailInstructions');
        instructionsList.innerHTML = '';
        recipe.instructions.split('\n').forEach((instruction, index) => {
            if (instruction.trim()) {
                const li = document.createElement('li');
                li.textContent = instruction.replace(/^\d+\.\s*/, '');
                instructionsList.appendChild(li);
            }
        });
        
        // Update favorite button
        const favoriteBtn = document.getElementById('favoriteBtn');
        favoriteBtn.textContent = recipe.isFavorite ? '♥' : '♡';
        favoriteBtn.classList.toggle('active', recipe.isFavorite);
        
        this.recipeDetailModal.style.display = 'block';
    }

    editCurrentRecipe() {
        if (this.currentViewingRecipe) {
            this.recipeDetailModal.style.display = 'none';
            this.showEditRecipeModal(this.currentViewingRecipe);
        }
    }

    deleteCurrentRecipe() {
        if (this.currentViewingRecipe) {
            this.deleteRecipe(this.currentViewingRecipe.id);
        }
    }

    filterRecipes() {
        const searchTerm = this.searchInput.value.toLowerCase().trim();
        const categoryFilter = this.categoryFilter.value;
        const difficultyFilter = this.difficultyFilter.value;
        const timeFilter = this.timeFilter.value;

        this.filteredRecipes = this.recipes.filter(recipe => {
            // Search filter
            const matchesSearch = !searchTerm || 
                recipe.name.toLowerCase().includes(searchTerm) ||
                recipe.description.toLowerCase().includes(searchTerm) ||
                recipe.ingredients.toLowerCase().includes(searchTerm) ||
                recipe.instructions.toLowerCase().includes(searchTerm);

            // Category filter
            const matchesCategory = categoryFilter === 'all' || recipe.category === categoryFilter;

            // Difficulty filter
            const matchesDifficulty = difficultyFilter === 'all' || recipe.difficulty === difficultyFilter;

            // Time filter
            let matchesTime = true;
            if (timeFilter === 'quick') {
                matchesTime = recipe.cookingTime < 30;
            } else if (timeFilter === 'medium') {
                matchesTime = recipe.cookingTime >= 30 && recipe.cookingTime <= 60;
            } else if (timeFilter === 'long') {
                matchesTime = recipe.cookingTime > 60;
            }

            return matchesSearch && matchesCategory && matchesDifficulty && matchesTime;
        });

        this.displayRecipes();
        this.updateSectionTitle();
    }

    displayRecipes() {
        this.recipesContainer.innerHTML = '';
        
        if (this.filteredRecipes.length === 0) {
            this.noRecipesMessage.classList.remove('hidden');
            return;
        }
        
        this.noRecipesMessage.classList.add('hidden');
        
        this.filteredRecipes.forEach(recipe => {
            const recipeCard = this.createRecipeCard(recipe);
            this.recipesContainer.appendChild(recipeCard);
        });
    }

    createRecipeCard(recipe) {
        const card = document.createElement('div');
        card.className = `recipe-card ${this.currentView}-view`;
        
        const imageContent = recipe.image ? 
            `<img src="${recipe.image}" alt="${recipe.name}" class="recipe-image">` :
            `<div class="recipe-image">🍽️</div>`;
        
        card.innerHTML = `
            ${imageContent}
            <div class="recipe-content">
                <div class="recipe-header">
                    <h3 class="recipe-name">${recipe.name}</h3>
                    <span class="favorite-indicator ${recipe.isFavorite ? 'active' : ''}" 
                          onclick="recipeBook.toggleFavorite(${recipe.id}); event.stopPropagation();">
                        ${recipe.isFavorite ? '♥' : '♡'}
                    </span>
                </div>
                <div class="recipe-meta">
                    <span class="recipe-badge recipe-category">${this.formatCategory(recipe.category)}</span>
                    <span class="recipe-badge recipe-difficulty ${recipe.difficulty}">${this.formatDifficulty(recipe.difficulty)}</span>
                    <span class="recipe-badge recipe-time">⏱️ ${recipe.cookingTime} min</span>
                </div>
                <p class="recipe-description">${recipe.description || 'No description available.'}</p>
                <div class="recipe-actions">
                    <button class="recipe-action-btn" onclick="recipeBook.showRecipeDetail(recipeBook.recipes.find(r => r.id === ${recipe.id})); event.stopPropagation();">
                        👁️ View
                    </button>
                    <button class="recipe-action-btn" onclick="recipeBook.showEditRecipeModal(recipeBook.recipes.find(r => r.id === ${recipe.id})); event.stopPropagation();">
                        ✏️ Edit
                    </button>
                    <button class="recipe-action-btn" onclick="recipeBook.deleteRecipe(${recipe.id}); event.stopPropagation();">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            this.showRecipeDetail(recipe);
        });
        
        return card;
    }

    setView(viewType) {
        this.currentView = viewType;
        
        // Update button states
        this.gridViewBtn.classList.toggle('active', viewType === 'grid');
        this.listViewBtn.classList.toggle('active', viewType === 'list');
        
        // Update container class
        this.recipesContainer.className = `recipes-container ${viewType}-view`;
        
        // Re-render recipes with new view
        this.displayRecipes();
    }

    updateStats() {
        this.totalRecipes.textContent = this.recipes.length;
        
        const categories = new Set(this.recipes.map(recipe => recipe.category));
        this.totalCategories.textContent = categories.size;
        
        const favorites = this.recipes.filter(recipe => recipe.isFavorite);
        this.totalFavorites.textContent = favorites.length;
    }

    updateSectionTitle() {
        const searchTerm = this.searchInput.value.trim();
        const categoryFilter = this.categoryFilter.value;
        const difficultyFilter = this.difficultyFilter.value;
        const timeFilter = this.timeFilter.value;
        
        let title = 'All Recipes';
        
        if (searchTerm) {
            title = `Search Results for "${searchTerm}"`;
        } else if (categoryFilter !== 'all') {
            title = `${this.formatCategory(categoryFilter)} Recipes`;
        } else if (difficultyFilter !== 'all') {
            title = `${this.formatDifficulty(difficultyFilter)} Recipes`;
        }
        
        this.sectionTitle.textContent = `${title} (${this.filteredRecipes.length})`;
    }

    formatCategory(category) {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }

    formatDifficulty(difficulty) {
        return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
    }

    showNotification(message) {
        // Simple notification system
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 2000;
            animation: slideInRight 0.3s ease-out;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    saveRecipesToStorage() {
        localStorage.setItem('recipeBookData', JSON.stringify(this.recipes));
    }

    loadRecipesFromStorage() {
        const savedRecipes = localStorage.getItem('recipeBookData');
        if (savedRecipes) {
            this.recipes = JSON.parse(savedRecipes);
            this.filteredRecipes = [...this.recipes];
        } else {
            this.filteredRecipes = [];
        }
    }
}

// Initialize the Recipe Book application
let recipeBook;
document.addEventListener('DOMContentLoaded', () => {
    recipeBook = new RecipeBook();
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);