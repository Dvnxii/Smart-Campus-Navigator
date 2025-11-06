
// Priority Queue Implementation for Dijkstra's Algorithm
class PriorityQueue {
    constructor() {
        this.values = [];
    }

    enqueue(val, priority) {
        this.values.push({ val, priority });
        this.sort();
    }

    dequeue() {
        return this.values.shift();
    }

    sort() {
        this.values.sort((a, b) => a.priority - b.priority);
    }

    isEmpty() {
        return this.values.length === 0;
    }
}

// Graph Data Structure using Adjacency List
class Graph {
    constructor() {
        this.adjacencyList = {};
        this.locations = {};
    }

    // Add a vertex (location) to the graph
    addVertex(vertex, name) {
        if (!this.adjacencyList[vertex]) {
            this.adjacencyList[vertex] = [];
            this.locations[vertex] = name;
        }
    }

    // Add an edge (path) between two vertices with weight (distance)
    addEdge(vertex1, vertex2, weight) {
        this.adjacencyList[vertex1].push({ node: vertex2, weight });
        // For undirected graph, add reverse edge
        this.adjacencyList[vertex2].push({ node: vertex1, weight });
    }

    // Dijkstra's Algorithm - To Find shortest path between two vertices
    dijkstra(start, finish) {
        const distances = {};
        const previous = {};
        const pq = new PriorityQueue();
        let path = [];

        // Initialize distances and previous
        for (let vertex in this.adjacencyList) {
            if (vertex === start) {
                distances[vertex] = 0;
                pq.enqueue(vertex, 0);
            } else {
                distances[vertex] = Infinity;
                pq.enqueue(vertex, Infinity);
            }
            previous[vertex] = null;
        }

        // Main algorithm loop
        while (!pq.isEmpty()) {
            let smallest = pq.dequeue().val;

            if (smallest === finish) {
                // Build path
                while (previous[smallest]) {
                    path.push(smallest);
                    smallest = previous[smallest];
                }
                break;
            }

            if (smallest || distances[smallest] !== Infinity) {
                for (let neighbor in this.adjacencyList[smallest]) {
                    let nextNode = this.adjacencyList[smallest][neighbor];
                    let candidate = distances[smallest] + nextNode.weight;

                    if (candidate < distances[nextNode.node]) {
                        distances[nextNode.node] = candidate;
                        previous[nextNode.node] = smallest;
                        pq.enqueue(nextNode.node, candidate);
                    }
                }
            }
        }

        // Add start to path and reverse
        path.push(start);
        path.reverse();

        return {
            distance: distances[finish],
            path: path
        };
    }

    // To Get location name by ID
    getLocationName(id) {
        return this.locations[id] || 'Unknown';
    }
}

//CAMPUS DATA 

// Initializing Graph
const campusGraph = new Graph();

// Campus Locations Data
const campusLocations = {
    1: { name: 'Main Gate', type: 'Entrance' },
    2: { name: 'Central Library', type: 'Academic Building' },
    3: { name: 'Student Cafeteria', type: 'Dining Facility' },
    4: { name: 'Computer Science Lab', type: 'Academic Building' },
    5: { name: 'Administration Block', type: 'Administrative Building' },
    6: { name: 'Sports Complex', type: 'Sports Facility' },
    7: { name: 'Main Auditorium', type: 'Event Hall' },
    8: { name: 'Hostel Block A', type: 'Accommodation' }
};

// Adding vertices to graph
for (let id in campusLocations) {
    campusGraph.addVertex(id, campusLocations[id].name);
}

// Campus Paths with distances (in meters) and estimated time (in seconds)
const campusPaths = [
    { from: '1', to: '2', distance: 150, time: 120 },  // Main Gate to Library
    { from: '1', to: '7', distance: 100, time: 80 },   // Main Gate to Auditorium
    { from: '2', to: '3', distance: 120, time: 96 },   // Library to Cafeteria
    { from: '2', to: '4', distance: 180, time: 144 },  // Library to Computer Lab
    { from: '3', to: '5', distance: 90, time: 72 },    // Cafeteria to Admin Block
    { from: '4', to: '6', distance: 200, time: 160 },  // Computer Lab to Sports Complex
    { from: '5', to: '7', distance: 80, time: 64 },    // Admin Block to Auditorium
    { from: '6', to: '8', distance: 150, time: 120 },  // Sports Complex to Hostel
    { from: '3', to: '7', distance: 110, time: 88 },   // Cafeteria to Auditorium
    { from: '4', to: '5', distance: 95, time: 76 },    // Computer Lab to Admin Block
];

// Storeing path details for retrieval
const pathDetails = {};
campusPaths.forEach(path => {
    const key = `${path.from}-${path.to}`;
    const reverseKey = `${path.to}-${path.from}`;
    pathDetails[key] = { distance: path.distance, time: path.time };
    pathDetails[reverseKey] = { distance: path.distance, time: path.time };
});

// Adding edges to graph
campusPaths.forEach(path => {
    campusGraph.addEdge(path.from, path.to, path.distance);
});

// User Database (Simple array for demo)
const users = [
    { username: 'admin', password: 'admin123', name: 'Admin User', email: 'admin@campus.edu', userType: 'admin' },
    { username: 'student', password: 'student123', name: 'Student User', email: 'student@campus.edu', userType: 'student' },
    { username: 'faculty', password: 'faculty123', name: 'Faculty Member', email: 'faculty@campus.edu', userType: 'faculty' }
];

// Load users from localStorage
function loadUsers() {
    const savedUsers = localStorage.getItem('campusUsers');
    if (savedUsers) {
        const parsed = JSON.parse(savedUsers);
        // Keep default users and add registered users
        const defaultUsernames = ['admin', 'student', 'faculty'];
        const registeredUsers = parsed.filter(u => !defaultUsernames.includes(u.username));
        users.push(...registeredUsers);
    }
}

// Save users to localStorage
function saveUsers() {
    localStorage.setItem('campusUsers', JSON.stringify(users));
}

// Location Items Storage (Classes/Labs per location)
const locationItems = {};

// Load location items from localStorage
function loadLocationItems() {
    const saved = localStorage.getItem('campusLocationItems');
    if (saved) {
        Object.assign(locationItems, JSON.parse(saved));
    }
}

// Save location items to localStorage
function saveLocationItems() {
    localStorage.setItem('campusLocationItems', JSON.stringify(locationItems));
}

// APPLICATION STATE 

let currentUser = null;
let currentLocationId = null;

// HELPER FUNCTIONS 

// Navigation between pages
function navigateToPage(pageId) {
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Format time from seconds to readable format
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    if (minutes === 0) {
        return `${remainingSeconds} sec`;
    } else if (remainingSeconds === 0) {
        return `${minutes} min`;
    } else {
        return `${minutes} min ${remainingSeconds} sec`;
    }
}

// Get path details between two locations
function getPathDetail(from, to) {
    const key = `${from}-${to}`;
    return pathDetails[key] || { distance: 0, time: 0 };
}

// FOR LOGIN AND REGISTER FUNCTIONS

document.addEventListener('DOMContentLoaded', function() {
    // Load saved users and location items
    loadUsers();
    loadLocationItems();
    
    // LOGIN FORM HANDLER
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            
            // Authenticate user
            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                currentUser = user;
                
                // Update user display
                document.getElementById('userDisplay').textContent = user.name;
                
                // Clear form
                document.getElementById('username').value = '';
                document.getElementById('password').value = '';
                
                // Navigate to gallery page
                navigateToPage('galleryPage');
                
                // Show success message (optional)
                console.log('Login successful!');
            } else {
                alert('Invalid username or password!\n\nValid credentials:\nadmin / admin123\nstudent / student123\nfaculty / faculty123');
            }
        });
    }
    
    // REGISTER FORM HANDLER
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullName = document.getElementById('regFullName').value.trim();
            const username = document.getElementById('regUsername').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('regConfirmPassword').value;
            const userType = document.getElementById('regUserType').value;
            
            // Validation
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            if (password.length < 6) {
                alert('Password must be at least 6 characters long!');
                return;
            }
            
            // Check if username already exists
            if (users.find(u => u.username === username)) {
                alert('Username already exists! Please choose a different username.');
                return;
            }
            
            // Check if email already exists
            if (users.find(u => u.email === email)) {
                alert('Email already registered! Please use a different email.');
                return;
            }
            
            // Create new user
            const newUser = {
                username: username,
                password: password,
                name: fullName,
                email: email,
                userType: userType,
                registeredAt: new Date().toISOString()
            };
            
            // Add to users array
            users.push(newUser);
            
            // Save to localStorage
            saveUsers();
            
            // Clear form
            registerForm.reset();
            
            // Show success message
            alert('✅ Registration successful! You can now login with your credentials.');
            
            // Navigate to login page
            showLoginPage(new Event('click'));
        });
    }
    
    // GALLERY ITEMS CLICK HANDLER
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const locationId = this.getAttribute('data-location');
            const locationName = this.querySelector('h3').textContent;
            
            console.log(`Clicked: ${locationName} (ID: ${locationId})`);
            
            // Open location modal
            openLocationModal(locationId, locationName);
        });
    });
    
    // LOCATION ITEM FORM HANDLER
    const locationItemForm = document.getElementById('locationItemForm');
    if (locationItemForm) {
        locationItemForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addLocationItem();
        });
    }
});

// Open location modal
function openLocationModal(locationId, locationName) {
    currentLocationId = locationId;
    const modal = document.getElementById('locationModal');
    const modalTitle = document.getElementById('locationModalTitle');
    const adminFormSection = document.getElementById('adminFormSection');
    
    modalTitle.textContent = `📍 ${locationName}`;
    
    // Show/hide form based on user role
    if (currentUser && currentUser.username === 'admin') {
        adminFormSection.style.display = 'block';
    } else {
        adminFormSection.style.display = 'none';
    }
    
    // Clear form
    document.getElementById('locationItemForm').reset();
    
    // Load items for this location
    loadLocationItemsList(locationId);
    
    // Show modal
    modal.classList.add('active');
}

// Close location modal
function closeLocationModal() {
    const modal = document.getElementById('locationModal');
    modal.classList.remove('active');
    currentLocationId = null;
}

// Add new class/lab to location
function addLocationItem() {
    if (!currentLocationId) return;
    
    const newItem = {
        id: Date.now(),
        name: document.getElementById('className').value.trim(),
        floor: document.getElementById('classFloor').value.trim(),
        capacity: document.getElementById('classCapacity').value.trim(),
        description: document.getElementById('classDescription').value.trim(),
        createdAt: new Date().toISOString()
    };
    
    // Initialize array if doesn't exist
    if (!locationItems[currentLocationId]) {
        locationItems[currentLocationId] = [];
    }
    
    // Add item
    locationItems[currentLocationId].push(newItem);
    
    // Save to localStorage
    saveLocationItems();
    
    // Clear form
    document.getElementById('locationItemForm').reset();
    
    // Reload items list
    loadLocationItemsList(currentLocationId);
    
    // Show success message
    alert('✅ Class/Lab added successfully!');
}

// Load items list for a location
function loadLocationItemsList(locationId) {
    const itemsList = document.getElementById('locationItemsList');
    const items = locationItems[locationId] || [];
    const isAdmin = currentUser && currentUser.username === 'admin';
    
    if (items.length === 0) {
        itemsList.innerHTML = `
            <div class="location-empty-state">
                <div class="location-empty-state-icon">📭</div>
                <p>No classes or labs added yet.${isAdmin ? '<br>Use the form above to add your first one!' : ''}</p>
            </div>
        `;
        return;
    }
    
    itemsList.innerHTML = items.map((item, index) => `
        <div class="location-item-card">
            <div class="location-item-header">
                <div>
                    <div class="location-item-title">📚 ${item.name}</div>
                    <div class="location-item-meta">
                        ${item.floor ? `<span>🔢 ${item.floor}</span>` : ''}
                        ${item.capacity ? `<span>👥 ${item.capacity}</span>` : ''}
                    </div>
                </div>
                ${isAdmin ? `
                <div class="location-item-actions">
                    <button class="btn-delete-item" onclick="deleteLocationItem('${locationId}', ${index})">
                        🗑️ Delete
                    </button>
                </div>
                ` : ''}
            </div>
            ${item.description ? `<div class="location-item-description">${item.description}</div>` : ''}
        </div>
    `).join('');
}

// Delete item from location
function deleteLocationItem(locationId, index) {
    if (confirm('Are you sure you want to delete this class/lab?')) {
        locationItems[locationId].splice(index, 1);
        saveLocationItems();
        loadLocationItemsList(locationId);
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('locationModal');
    if (event.target === modal) {
        closeLocationModal();
    }
};

// NAVIGATION INPUT FUNCTION

document.getElementById('routeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const startLocation = document.getElementById('startLocation').value;
    const endLocation = document.getElementById('endLocation').value;
    
    // Validation
    if (!startLocation || !endLocation) {
        alert('Please select both starting point and destination!');
        return;
    }
    
    if (startLocation === endLocation) {
        alert('Starting point and destination cannot be the same!');
        return;
    }
    
    // Find shortest path using Dijkstra's Algorithm
    const result = campusGraph.dijkstra(startLocation, endLocation);
    
    // To Check if path exists
    if (result.distance === Infinity || result.path.length === 0) {
        alert('No path found between these locations!');
        return;
    }
    
    // Display the route
    displayRoute(result);
    
    // Navigate to route page
    navigateToPage('routePage');
});

// ROUTE DISPLAY FUNCTION

function displayRoute(result) {
    const { distance, path } = result;
    
    // Calculate total time
    let totalTime = 0;
    for (let i = 0; i < path.length - 1; i++) {
        const detail = getPathDetail(path[i], path[i + 1]);
        totalTime += detail.time;
    }
    
    // Update summary
    document.getElementById('totalDistance').textContent = `${distance} m`;
    document.getElementById('totalTime').textContent = formatTime(totalTime);
    document.getElementById('totalSteps').textContent = path.length - 1;
    
    // Generate step-by-step directions
    const routeStepsContainer = document.getElementById('routeSteps');
    routeStepsContainer.innerHTML = '';
    
    // Starting point
    const startHTML = `
        <div class="step">
            <div class="step-number">🚀</div>
            <div class="step-content">
                <div class="step-direction">
                    <strong>Starting Point: ${campusGraph.getLocationName(path[0])}</strong>
                </div>
                <div class="step-details">
                    <span class="step-detail-item">📍 Begin your journey here</span>
                </div>
            </div>
        </div>
    `;
    routeStepsContainer.innerHTML += startHTML;
    
    // Generating steps for each segment
    for (let i = 0; i < path.length - 1; i++) {
        const fromId = path[i];
        const toId = path[i + 1];
        const fromName = campusGraph.getLocationName(fromId);
        const toName = campusGraph.getLocationName(toId);
        const detail = getPathDetail(fromId, toId);
        
        const stepHTML = `
            <div class="step">
                <div class="step-number">${i + 1}</div>
                <div class="step-content">
                    <div class="step-direction">
                        <span>${fromName}</span>
                        <span class="step-arrow">→</span>
                        <span>${toName}</span>
                    </div>
                    <div class="step-details">
                        <span class="step-detail-item">📏 ${detail.distance}m</span>
                        <span class="step-detail-item">⏱️ ${formatTime(detail.time)}</span>
                    </div>
                </div>
            </div>
        `;
        
        routeStepsContainer.innerHTML += stepHTML;
    }
    
    // Final destination
    const endHTML = `
        <div class="step final-step">
            <div class="step-number">✓</div>
            <div class="step-content">
                <div class="step-direction">
                    <strong>Destination Reached: ${campusGraph.getLocationName(path[path.length - 1])}</strong>
                </div>
                <div class="step-details">
                    <span class="step-detail-item">🎯 You have arrived at your destination!</span>
                </div>
            </div>
        </div>
    `;
    
    routeStepsContainer.innerHTML += endHTML;
}

// ✅ Function to open Campus Map in new tab
function openCampusMap() {
    window.open(
        'https://www.google.com/maps/d/u/0/viewer?ll=29.375481315255968%2C79.53048674452495&z=19&mid=1iyhVqCq_rNlF06sGsNBCA4J9pPJ3BEs',
        '_blank'
    );
}

document.addEventListener('DOMContentLoaded', function() {
    // Campus Map next to Navigation button
    const navButton = document.querySelector('button[onclick*="navigateToPage(\'navigationPage\')"]');
    if (navButton) {
        const mapButton1 = document.createElement('button');
        mapButton1.textContent = 'Campus Map';
        mapButton1.className = 'campus-map-btn';
        mapButton1.onclick = openCampusMap;
        navButton.insertAdjacentElement('afterend', mapButton1);
    }

    // Campus Map next to Logout button (detect by ID or by text)
    let logoutButton = document.getElementById('logoutButton');
    if (!logoutButton) {
        logoutButton = Array.from(document.querySelectorAll('button')).find(
            btn => btn.textContent.trim().toLowerCase() === 'logout'
        );
    }

    if (logoutButton) {
        const mapButton2 = document.createElement('button');
        mapButton2.textContent = 'Campus Map';
        mapButton2.className = 'campus-map-btn';
        mapButton2.onclick = openCampusMap;
        logoutButton.insertAdjacentElement('afterend', mapButton2);
    } else {
        console.warn('Logout button not found!');
    }
});



// LOGOUT FUNCTION

function logout() {
    currentUser = null;
    
    // Clear forms
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('startLocation').value = '';
    document.getElementById('endLocation').value = '';
    
    // Navigation to login page
    navigateToPage('loginPage');
    
    console.log('Logged out successfully');
}

// KEYBOARD SHORTCUTS

document.addEventListener('keydown', function(e) {
    // ESC key to go back
    if (e.key === 'Escape') {
        const currentPage = document.querySelector('.page.active');
        
        if (currentPage.id === 'routePage') {
            navigateToPage('navigationPage');
        } else if (currentPage.id === 'navigationPage') {
            navigateToPage('galleryPage');
        } else if (currentPage.id === 'galleryPage' && currentUser) {
            // Don't go back to login if user is logged in
            return;
        }
    }
});

// INITIALIZATION

console.log('='.repeat(50));
console.log('Smart Campus Navigator - Initialized');
console.log('='.repeat(50));
console.log('Data Structures Used:');
console.log('  • Graph (Adjacency List)');
console.log('  • Priority Queue (Min-Heap)');
console.log('Algorithm: Dijkstra\'s Shortest Path');
console.log('='.repeat(50));
console.log('Campus Locations:', Object.keys(campusLocations).length);
console.log('Campus Paths:', campusPaths.length);
console.log('Graph Vertices:', Object.keys(campusGraph.adjacencyList).length);
console.log('='.repeat(50));
console.log('Valid Login Credentials:');
users.forEach(user => {
    console.log(`  • ${user.username} / ${user.password}`);
});
console.log('='.repeat(50));