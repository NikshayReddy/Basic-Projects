// Interactive Map Application
class InteractiveMap {
    constructor() {
        this.map = null;
        this.markers = [];
        this.currentLocation = null;
        this.locations = [];
        this.filteredLocations = [];
        
        this.initializeLocations();
        this.initializeMap();
        this.setupEventListeners();
        this.displayLocations();
    }

    // Initialize sample locations data
    initializeLocations() {
        this.locations = [
            {
                id: 1,
                name: "Central Park",
                category: "park",
                description: "A large public park in Manhattan, New York City. Central Park is an urban park between the Upper West Side and Upper East Side, which attracts millions of visitors yearly.",
                address: "New York, NY 10024, USA",
                coordinates: [40.7829, -73.9654],
                image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=400&h=250&fit=crop",
                icon: "🌳",
                details: {
                    hours: "6:00 AM - 1:00 AM",
                    phone: "+1 (212) 310-6600",
                    website: "www.centralparknyc.org",
                    rating: "4.7/5"
                }
            },
            {
                id: 2,
                name: "Metropolitan Museum",
                category: "museum",
                description: "The Metropolitan Museum of Art, colloquially referred to as the Met, is an encyclopedic art museum in New York City. It is the largest art museum in the Americas.",
                address: "1000 5th Ave, New York, NY 10028, USA",
                coordinates: [40.7794, -73.9632],
                image: "https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=400&h=250&fit=crop",
                icon: "🏛️",
                details: {
                    hours: "10:00 AM - 5:00 PM",
                    phone: "+1 (212) 535-7710",
                    website: "www.metmuseum.org",
                    rating: "4.6/5"
                }
            },
            {
                id: 3,
                name: "Times Square",
                category: "landmark",
                description: "Times Square is a major commercial intersection, tourist destination, entertainment hub, and neighborhood in Midtown Manhattan, New York City.",
                address: "Times Square, New York, NY 10036, USA",
                coordinates: [40.7580, -73.9855],
                image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop",
                icon: "🏙️",
                details: {
                    hours: "24/7",
                    phone: "N/A",
                    website: "www.timessquarenyc.org",
                    rating: "4.3/5"
                }
            },
            {
                id: 4,
                name: "Joe's Pizza",
                category: "restaurant",
                description: "Authentic New York-style pizza joint serving classic slices and whole pies since 1975. A true NYC institution beloved by locals and tourists alike.",
                address: "7 Carmine St, New York, NY 10014, USA",
                coordinates: [40.7301, -74.0027],
                image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=250&fit=crop",
                icon: "🍕",
                details: {
                    hours: "10:00 AM - 4:00 AM",
                    phone: "+1 (212) 366-1182",
                    website: "www.joespizzanyc.com",
                    rating: "4.4/5"
                }
            },
            {
                id: 5,
                name: "Brooklyn Bridge",
                category: "landmark",
                description: "The Brooklyn Bridge is a hybrid cable-stayed/suspension bridge in New York City, spanning the East River between Manhattan and Brooklyn.",
                address: "Brooklyn Bridge, New York, NY 10038, USA",
                coordinates: [40.7061, -73.9969],
                image: "https://images.unsplash.com/photo-1543832923-44667a44c804?w=400&h=250&fit=crop",
                icon: "🌉",
                details: {
                    hours: "24/7",
                    phone: "N/A",
                    website: "www.nyc.gov/brooklynbridge",
                    rating: "4.8/5"
                }
            },
            {
                id: 6,
                name: "SoHo Shopping District",
                category: "shopping",
                description: "SoHo is known for its trendy boutiques, art galleries, and cast-iron architecture. A premier shopping destination in Manhattan.",
                address: "SoHo, New York, NY 10012, USA",
                coordinates: [40.7230, -74.0020],
                image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=250&fit=crop",
                icon: "🛍️",
                details: {
                    hours: "10:00 AM - 8:00 PM",
                    phone: "N/A",
                    website: "www.soho-nyc.com",
                    rating: "4.5/5"
                }
            }
        ];

        this.filteredLocations = [...this.locations];
    }

    // Initialize the Leaflet map
    initializeMap() {
        // Show loading indicator
        document.getElementById('loadingIndicator').classList.remove('hidden');

        // Initialize map centered on New York City
        this.map = L.map('map').setView([40.7589, -73.9851], 12);

        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);

        // Add markers for all locations
        this.addMarkersToMap();

        // Hide loading indicator after map loads
        this.map.whenReady(() => {
            setTimeout(() => {
                document.getElementById('loadingIndicator').classList.add('hidden');
            }, 500);
        });
    }

    // Add markers to the map
    addMarkersToMap() {
        // Clear existing markers
        this.markers.forEach(marker => {
            this.map.removeLayer(marker);
        });
        this.markers = [];

        // Add markers for filtered locations
        this.filteredLocations.forEach(location => {
            const marker = L.marker(location.coordinates)
                .addTo(this.map)
                .bindPopup(this.createPopupContent(location));

            // Store reference to location in marker
            marker.locationData = location;

            // Add click event to marker
            marker.on('click', () => {
                this.selectLocation(location.id);
            });

            this.markers.push(marker);
        });
    }

    // Create popup content for markers
    createPopupContent(location) {
        return `
            <div class="popup-content">
                <img src="${location.image}" alt="${location.name}" class="popup-image">
                <div style="padding: 1rem;">
                    <div class="popup-header">
                        <div class="popup-icon">${location.icon}</div>
                        <div class="popup-title">${location.name}</div>
                        <div class="popup-category">${this.formatCategory(location.category)}</div>
                    </div>
                    <div class="popup-description">${location.description.substring(0, 100)}...</div>
                    <div class="popup-address">📍 ${location.address}</div>
                    <div class="popup-actions">
                        <button class="popup-btn primary" onclick="mapApp.showLocationDetail(${location.id})">
                            View Details
                        </button>
                        <button class="popup-btn secondary" onclick="mapApp.getDirections(${location.id})">
                            Directions
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Display locations in sidebar
    displayLocations() {
        const locationsList = document.getElementById('locationsList');
        locationsList.innerHTML = '';

        this.filteredLocations.forEach(location => {
            const locationElement = document.createElement('div');
            locationElement.className = 'location-item';
            locationElement.dataset.locationId = location.id;

            locationElement.innerHTML = `
                <div class="location-header">
                    <div class="location-icon">${location.icon}</div>
                    <div class="location-name">${location.name}</div>
                    <div class="location-category">${this.formatCategory(location.category)}</div>
                </div>
                <div class="location-description">${location.description.substring(0, 120)}...</div>
                <div class="location-address">📍 ${location.address}</div>
            `;

            locationElement.addEventListener('click', () => {
                this.selectLocation(location.id);
                this.centerMapOnLocation(location);
            });

            locationsList.appendChild(locationElement);
        });
    }

    // Select a location
    selectLocation(locationId) {
        // Remove active class from all location items
        document.querySelectorAll('.location-item').forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to selected location
        const selectedElement = document.querySelector(`[data-location-id="${locationId}"]`);
        if (selectedElement) {
            selectedElement.classList.add('active');
        }
    }

    // Center map on location
    centerMapOnLocation(location) {
        this.map.setView(location.coordinates, 15);
        
        // Find and open the marker popup
        const marker = this.markers.find(m => m.locationData.id === location.id);
        if (marker) {
            marker.openPopup();
        }
    }

    // Show location detail modal
    showLocationDetail(locationId) {
        const location = this.locations.find(loc => loc.id === locationId);
        if (!location) return;

        const modal = document.getElementById('locationModal');
        const locationDetail = document.getElementById('locationDetail');

        locationDetail.innerHTML = `
            <img src="${location.image}" alt="${location.name}" class="modal-image">
            <div class="modal-body">
                <div class="modal-header">
                    <div class="modal-icon">${location.icon}</div>
                    <div class="modal-title">${location.name}</div>
                    <div class="modal-category">${this.formatCategory(location.category)}</div>
                </div>
                <div class="modal-description">${location.description}</div>
                <div class="modal-details">
                    <div class="detail-item">
                        <div class="detail-icon">📍</div>
                        <div class="detail-text">${location.address}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-icon">🕒</div>
                        <div class="detail-text">${location.details.hours}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-icon">📞</div>
                        <div class="detail-text">${location.details.phone}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-icon">🌐</div>
                        <div class="detail-text">${location.details.website}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-icon">⭐</div>
                        <div class="detail-text">${location.details.rating}</div>
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';
    }

    // Get directions to location
    getDirections(locationId) {
        const location = this.locations.find(loc => loc.id === locationId);
        if (!location) return;

        if (this.currentLocation) {
            const url = `https://www.google.com/maps/dir/${this.currentLocation.lat},${this.currentLocation.lng}/${location.coordinates[0]},${location.coordinates[1]}`;
            window.open(url, '_blank');
        } else {
            const url = `https://www.google.com/maps/search/${encodeURIComponent(location.address)}`;
            window.open(url, '_blank');
        }
    }

    // Search locations
    searchLocations(query) {
        if (!query.trim()) {
            this.filteredLocations = [...this.locations];
        } else {
            const searchTerm = query.toLowerCase();
            this.filteredLocations = this.locations.filter(location =>
                location.name.toLowerCase().includes(searchTerm) ||
                location.description.toLowerCase().includes(searchTerm) ||
                location.address.toLowerCase().includes(searchTerm) ||
                location.category.toLowerCase().includes(searchTerm)
            );
        }

        this.displayLocations();
        this.addMarkersToMap();
    }

    // Filter locations by category
    filterByCategory(category) {
        if (category === 'all') {
            this.filteredLocations = [...this.locations];
        } else {
            this.filteredLocations = this.locations.filter(location =>
                location.category === category
            );
        }

        this.displayLocations();
        this.addMarkersToMap();
    }

    // Get user's current location
    getCurrentLocation() {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by this browser.');
            return;
        }

        document.getElementById('loadingIndicator').classList.remove('hidden');

        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.currentLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };

                // Add marker for current location
                const currentLocationMarker = L.marker([this.currentLocation.lat, this.currentLocation.lng])
                    .addTo(this.map)
                    .bindPopup('📍 Your Current Location')
                    .openPopup();

                // Center map on current location
                this.map.setView([this.currentLocation.lat, this.currentLocation.lng], 15);

                document.getElementById('loadingIndicator').classList.add('hidden');
            },
            (error) => {
                console.error('Error getting location:', error);
                alert('Unable to get your current location. Please check your browser settings.');
                document.getElementById('loadingIndicator').classList.add('hidden');
            }
        );
    }

    // Format category name
    formatCategory(category) {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }

    // Setup event listeners
    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');

        searchBtn.addEventListener('click', () => {
            this.searchLocations(searchInput.value);
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchLocations(searchInput.value);
            }
        });

        // Category filter
        document.getElementById('categoryFilter').addEventListener('change', (e) => {
            this.filterByCategory(e.target.value);
        });

        // Current location button
        document.getElementById('locateBtn').addEventListener('click', () => {
            this.getCurrentLocation();
        });

        // Map controls
        document.getElementById('zoomInBtn').addEventListener('click', () => {
            this.map.zoomIn();
        });

        document.getElementById('zoomOutBtn').addEventListener('click', () => {
            this.map.zoomOut();
        });

        document.getElementById('resetViewBtn').addEventListener('click', () => {
            this.map.setView([40.7589, -73.9851], 12);
        });

        // Modal close
        document.querySelector('.close').addEventListener('click', () => {
            document.getElementById('locationModal').style.display = 'none';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (event) => {
            const modal = document.getElementById('locationModal');
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

// Initialize the map application
let mapApp;
document.addEventListener('DOMContentLoaded', () => {
    mapApp = new InteractiveMap();
});