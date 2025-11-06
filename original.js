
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
    { username: 'admin', password: 'admin123', name: 'Admin User' },
    { username: 'student', password: 'student123', name: 'Student User' },
    { username: 'faculty', password: 'faculty123', name: 'Faculty Member' }
];

// APPLICATION STATE 

let currentUser = null;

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

// FOR LOGIN FUNCTION 

document.getElementById('loginForm').addEventListener('submit', function(e) {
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

// GALLERY FUNCTION

// Add click to gallery items
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const locationId = this.getAttribute('data-location');
            const locationName = this.querySelector('h3').textContent;
            
            console.log(`Clicked: ${locationName} (ID: ${locationId})`);
            
            // Optional: You can add more functionality here
            // For example, show a modal with more details
        });
    });
});

//PAGE 3: NAVIGATION INPUT FUNCTIONALITY 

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
    
    // Check if path exists
    if (result.distance === Infinity || result.path.length === 0) {
        alert('No path found between these locations!');
        return;
    }
    
    // Display the route
    displayRoute(result);
    
    // Navigate to route page
    navigateToPage('routePage');
});

//  PAGE 4: ROUTE DISPLAY FUNCTIONALITY 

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
    
    // Generate steps for each segment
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

// LOGOUT FUNCTIONALITY 

function logout() {
    currentUser = null;
    
    // Clear forms
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('startLocation').value = '';
    document.getElementById('endLocation').value = '';
    
    // Navigate to login page
    navigateToPage('loginPage');
    
    console.log('Logged out successfully');
}

//  KEYBOARD SHORTCUTS 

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

//  INITIALIZATION 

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