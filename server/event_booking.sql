CREATE DATABASE IF NOT EXISTS event_booking;
USE event_booking;

CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    location VARCHAR(255),
    date DATETIME,
    total_seats INT,
    available_seats INT,
    price DECIMAL(10, 2),
    img VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile VARCHAR(50),
    quantity INT,
    total_amount DECIMAL(10, 2),
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('confirmed', 'cancelled') DEFAULT 'confirmed',
    FOREIGN KEY (event_id) REFERENCES events(id)
);

-- Seed Data
INSERT INTO events (title, description, location, date, total_seats, available_seats, price, img) VALUES 
('Arijit Singh Live Concert', 'Experience the magic of Arijit Singh live in Mumbai. A night filled with soulful melodies.', 'DY Patil Stadium, Mumbai', '2024-03-15 19:00:00', 500, 45, 2500.00, 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000&auto=format&fit=crop'),
('Sunburn Festival 2024', 'Asia''s biggest electronic music festival returns to Goa.', 'Vagator Beach, Goa', '2024-12-28 16:00:00', 5000, 1200, 4999.00, 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop'),
('Zakir Khan - Tathastu Tour', 'Catch the Sakht Launda live with his latest standup special.', 'Siri Fort Auditorium, Delhi', '2024-04-05 20:00:00', 1000, 12, 999.00, 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=800&auto=format&fit=crop'),
('IPL Final Screening', 'Watch the grand finale on the big screen with fellow cricket fans.', 'UB City, Bangalore', '2024-05-26 18:30:00', 200, 80, 499.00, 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop'),
('Comic Con India', 'The ultimate pop-culture event for comics, movies, and cosplay fans.', 'KTPO Trade Center, Bangalore', '2024-11-17 10:00:00', 5000, 2500, 899.00, 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=800&auto=format&fit=crop'),
('Food Truck Fiesta', 'A culinary journey with the best food trucks in the city.', 'Jawaharlal Nehru Stadium, Delhi', '2024-10-05 12:00:00', 1000, 400, 299.00, 'https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?q=80&w=800&auto=format&fit=crop'),
('Sula Fest', 'Music, wine, and gourmet food in the vineyards of Nashik.', 'Sula Vineyards, Nashik', '2024-02-03 14:00:00', 1500, 50, 3500.00, 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop'),
('Diwali Grand Bash', 'Celebrate the festival of lights with fireworks and traditional performances.', 'Gymkhana Club, Delhi', '2024-11-12 19:00:00', 300, 10, 1500.00, 'https://images.unsplash.com/photo-1514525253440-b393452e3383?q=80&w=800&auto=format&fit=crop');
