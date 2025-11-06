--  SMART CAMPUS NAVIGATOR DATABASE 
-- This database stores all campus navigation data
-- Database Management System: SQLite / MySQL / PostgreSQL

--  USERS TABLE 
-- Stores user authentication information
CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    email VARCHAR(100),
    user_type VARCHAR(20) DEFAULT 'student', -- student, faculty, admin, visitor
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP
);

-- Sample Users Data
INSERT INTO users (username, password, full_name, email, user_type) VALUES
('admin', 'admin123', 'Admin User', 'admin@campus.edu', 'admin'),
('student', 'student123', 'Student User', 'student@campus.edu', 'student'),
('faculty', 'faculty123', 'Faculty Member', 'faculty@campus.edu', 'faculty');

--  LOCATIONS TABLE 
-- Stores all campus locations (vertices/nodes in graph)
CREATE TABLE IF NOT EXISTS locations (
    location_id INTEGER PRIMARY KEY AUTOINCREMENT,
    location_name VARCHAR(100) NOT NULL,
    location_type VARCHAR(50), -- building, gate, landmark, facility
    description TEXT,
    latitude DECIMAL(10, 8),  -- For future GPS integration
    longitude DECIMAL(11, 8),
    floor_number INTEGER,      -- For multi-story buildings
    building_code VARCHAR(10), -- Short code for the location
    is_accessible BOOLEAN DEFAULT 1, -- Wheelchair accessible
    image_path VARCHAR(255),   -- Path to location image
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Locations Data
INSERT INTO locations (location_id, location_name, location_type, description, building_code, image_path) VALUES
(1, 'Main Gate', 'gate', 'Main entrance to the campus with security checkpoint', 'MG', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFmmWRQGshSRuZWyZNVipAxCtRrrBpPnO7LA&s'),
(2, 'Central Library', 'building', 'Three-story library with extensive book collection and study areas', 'LIB', 'https://images.shiksha.com/mediadata/images/1689075683phpwmRg1B.jpeg'),
(3, 'Student Cafeteria', 'facility', 'Large cafeteria serving breakfast, lunch, and dinner', 'CAF', 'images/cafeteria.jpg'),
(4, 'Computer Science Lab', 'building', 'Advanced computer lab with 100+ workstations', 'CSL', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGRnZuf7YjrN7UG3U9r02h6kb7hR-CNS0QFg&s'),
(5, 'Administration Block', 'building', 'Main administrative offices including registrar and finance', 'ADM', 'https://www.addressguru.in/images/1591699115.png'),
(6, 'Sports Complex', 'facility', 'Indoor sports facility with gym, basketball, and badminton courts', 'SPT', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjuhZ3iIA85YaCu347wKOAtvkmCalDDI3wjw&s'),
(7, 'Main Auditorium', 'building', 'Large auditorium with 500 seating capacity', 'AUD', 'https://gehu.ac.in/blog/public/upload/seo/20250711103143.webp'),
(8, 'Hostel Block A', 'building', 'Student accommodation with 200 rooms', 'HST', 'images/hostel.jpg');

--  PATHS TABLE 
-- Stores connections between locations (edges in graph)
CREATE TABLE IF NOT EXISTS paths (
    path_id INTEGER PRIMARY KEY AUTOINCREMENT,
    from_location_id INTEGER NOT NULL,
    to_location_id INTEGER NOT NULL,
    distance DECIMAL(10, 2) NOT NULL, -- Distance in meters
    estimated_time INTEGER NOT NULL,   -- Time in seconds (walking)
    path_type VARCHAR(50) DEFAULT 'walking', -- walking, cycling, vehicle
    is_covered BOOLEAN DEFAULT 0,      -- Is the path covered/sheltered
    has_stairs BOOLEAN DEFAULT 0,      -- Has stairs (for accessibility)
    path_condition VARCHAR(20) DEFAULT 'good', -- good, fair, poor
    notes TEXT,                        -- Additional path information
    FOREIGN KEY (from_location_id) REFERENCES locations(location_id),
    FOREIGN KEY (to_location_id) REFERENCES locations(location_id)
);

-- Sample Paths Data (Bidirectional paths)
INSERT INTO paths (from_location_id, to_location_id, distance, estimated_time, is_covered, has_stairs) VALUES
-- From Main Gate
(1, 2, 150, 120, 0, 0), -- Main Gate to Library
(2, 1, 150, 120, 0, 0), -- Library to Main Gate
(1, 7, 100, 80, 0, 0),  -- Main Gate to Auditorium
(7, 1, 100, 80, 0, 0),  -- Auditorium to Main Gate

-- From Library
(2, 3, 120, 96, 1, 0),  -- Library to Cafeteria (covered path)
(3, 2, 120, 96, 1, 0),  -- Cafeteria to Library
(2, 4, 180, 144, 0, 0), -- Library to Computer Lab
(4, 2, 180, 144, 0, 0), -- Computer Lab to Library

-- From Cafeteria
(3, 5, 90, 72, 0, 0),   -- Cafeteria to Admin Block
(5, 3, 90, 72, 0, 0),   -- Admin Block to Cafeteria
(3, 7, 110, 88, 0, 0),  -- Cafeteria to Auditorium
(7, 3, 110, 88, 0, 0),  -- Auditorium to Cafeteria

-- From Computer Lab
(4, 6, 200, 160, 0, 0), -- Computer Lab to Sports Complex
(6, 4, 200, 160, 0, 0), -- Sports Complex to Computer Lab
(4, 5, 95, 76, 0, 1),   -- Computer Lab to Admin (has stairs)
(5, 4, 95, 76, 0, 1),   -- Admin to Computer Lab

-- From Admin Block
(5, 7, 80, 64, 1, 0),   -- Admin Block to Auditorium (covered)
(7, 5, 80, 64, 1, 0),   -- Auditorium to Admin Block

-- From Sports Complex
(6, 8, 150, 120, 0, 0), -- Sports Complex to Hostel
(8, 6, 150, 120, 0, 0); -- Hostel to Sports Complex

--  NAVIGATION HISTORY TABLE 
-- Stores user navigation history for analytics
CREATE TABLE IF NOT EXISTS navigation_history (
    history_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    from_location_id INTEGER,
    to_location_id INTEGER,
    distance_traveled DECIMAL(10, 2),
    time_taken INTEGER,
    navigation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed BOOLEAN DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (from_location_id) REFERENCES locations(location_id),
    FOREIGN KEY (to_location_id) REFERENCES locations(location_id)
);

--  CAMPUS IMAGES TABLE 
-- Stores multiple images for each location
CREATE TABLE IF NOT EXISTS campus_images (
    image_id INTEGER PRIMARY KEY AUTOINCREMENT,
    location_id INTEGER,
    image_url VARCHAR(255) NOT NULL,
    image_title VARCHAR(100),
    caption TEXT,
    image_type VARCHAR(50), -- exterior, interior, aerial, map
    uploaded_by INTEGER,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_primary BOOLEAN DEFAULT 0, -- Primary image for the location
    FOREIGN KEY (location_id) REFERENCES locations(location_id),
    FOREIGN KEY (uploaded_by) REFERENCES users(user_id)
);

-- Sample Images Data
-- NOTE: Replace these paths with your actual image paths
INSERT INTO campus_images (location_id, image_url, image_title, caption, image_type, is_primary) VALUES
(1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFmmWRQGshSRuZWyZNVipAxCtRrrBpPnO7LA&s', 'Main Gate', 'Welcome to our campus', 'exterior', 1),
(2, 'https://images.shiksha.com/mediadata/images/1689075683phpwmRg1B.jpeg', 'Central Library', 'Knowledge hub of campus', 'exterior', 1),
(3, 'images/cafeteria.jpg', 'Cafeteria', 'Student dining area', 'interior', 1),
(4, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGRnZuf7YjrN7UG3U9r02h6kb7hR-CNS0QFg&s', 'Computer Lab', 'State-of-the-art computing facility', 'interior', 1),
(5, 'https://www.addressguru.in/images/1591699115.png', 'Administration', 'Administrative offices', 'exterior', 1),
(6, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjuhZ3iIA85YaCu347wKOAtvkmCalDDI3wjw&s', 'Sports Complex', 'Indoor sports facilities', 'interior', 1),
(7, 'https://gehu.ac.in/blog/public/upload/seo/20250711103143.webp', 'Auditorium', 'Main event hall', 'interior', 1),
(8, 'images/hostel.jpg', 'Hostel Block A', 'Student accommodation', 'exterior', 1);

--  FACILITIES TABLE 
-- Stores facilities available at each location
CREATE TABLE IF NOT EXISTS facilities (
    facility_id INTEGER PRIMARY KEY AUTOINCREMENT,
    location_id INTEGER,
    facility_name VARCHAR(100),
    facility_type VARCHAR(50), -- restroom, atm, parking, wifi, etc.
    is_available BOOLEAN DEFAULT 1,
    FOREIGN KEY (location_id) REFERENCES locations(location_id)
);

-- Sample Facilities Data
INSERT INTO facilities (location_id, facility_name, facility_type) VALUES
(2, 'WiFi Zone', 'wifi'),
(2, 'Reading Rooms', 'study_area'),
(2, 'Restrooms', 'restroom'),
(3, 'ATM Machine', 'atm'),
(3, 'Water Cooler', 'water'),
(4, 'WiFi Zone', 'wifi'),
(4, 'Printing Service', 'printing'),
(6, 'Locker Rooms', 'locker'),
(6, 'Water Fountain', 'water'),
(7, 'AC Auditorium', 'air_conditioning'),
(7, 'Audio Visual', 'av_equipment');

--  INDEXES FOR PERFORMANCE 
CREATE INDEX idx_paths_from ON paths(from_location_id);
CREATE INDEX idx_paths_to ON paths(to_location_id);
CREATE INDEX idx_history_user ON navigation_history(user_id);
CREATE INDEX idx_history_date ON navigation_history(navigation_date);
CREATE INDEX idx_images_location ON campus_images(location_id);

--  END OF DATABASE SCHEMA 