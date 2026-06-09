Smart Campus Navigator
A web-based interactive navigation tool for campus environments, built with HTML, CSS, JavaScript, and Google Maps API. Helps students, faculty, and visitors find their way around campus with ease.

Features
Interactive Campus Map — Powered by Google Maps API for real-time, accurate navigation
Location Search — Quickly find buildings, labs, departments, and facilities
Route Planning — Get step-by-step directions between any two campus points
Responsive UI — Works across desktop and mobile browsers

Tech Stack
LayerTechnologyFrontendHTML, CSS, JavaScriptMaps & NavigationGoogle Maps JavaScript APIDatabase SchemaSQL (schema.sql)

Project Structure
Smart-Campus-Navigator/
│
├── index.html       # Main entry point
├── script.js        # Core logic and Google Maps integration
├── original.js      # Utility / supporting scripts
├── styles.css       # Styling and layout
└── schema.sql       # Database schema (locations, routes, etc.)

Prerequisites

A modern web browser (Chrome, Firefox, Edge)
A valid Google Maps JavaScript API key

Setup
Clone the repository
bash   git clone https://github.com/Dvnxii/Smart-Campus-Navigator.git
   cd Smart-Campus-Navigator

Add your Google Maps API key
Open index.html and replace YOUR_API_KEY in the Maps script tag:

html   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>

 Future Improvements
 Indoor navigation support
 Real-time event-based route suggestions (e.g., avoid crowded areas)
 Mobile app version (React Native / Flutter)
 Integration with campus timetable/scheduling system
 Accessibility features (screen reader support, high-contrast mode)
