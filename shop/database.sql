CREATE DATABASE IF NOT EXISTS shop CHARACTER SET utf8mb4;
USE shop;

CREATE TABLE products (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price INT NOT NULL,
    category VARCHAR(30) NOT NULL
);

CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(10) NOT NULL,
    address VARCHAR(500) NOT NULL,
    total INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id VARCHAR(50) NOT NULL,
    quantity INT NOT NULL,
    price INT NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (id, name, price, category) VALUES
('sports-shoes', 'Sports Shoes', 1499, 'footwear'),
('classic-watch', 'Classic Watch', 2199, 'accessories'),
('wireless-headphones', 'Wireless Headphones', 1899, 'electronics'),
('fashion-handbag', 'Fashion Handbag', 1299, 'accessories'),
('digital-camera', 'Digital Camera', 4999, 'electronics'),
('casual-tshirt', 'Casual T-Shirt', 699, 'clothing'),
('running-sneakers', 'Running Sneakers', 2499, 'footwear'),
('white-sneakers', 'White Sneakers', 1799, 'footwear'),
('canvas-shoes', 'Canvas Shoes', 999, 'footwear'),
('leather-sandals', 'Leather Sandals', 649, 'footwear'),
('high-tops', 'High-Top Sneakers', 3299, 'footwear'),
('smart-watch', 'Smart Watch', 3999, 'electronics'),
('smartphone', 'Smartphone', 14999, 'electronics'),
('laptop', 'Slim Laptop', 45999, 'electronics'),
('bluetooth-speaker', 'Bluetooth Speaker', 2299, 'electronics'),
('over-ear-headphones', 'Over-Ear Headphones', 3499, 'electronics'),
('wireless-mouse', 'Wireless Mouse', 599, 'electronics'),
('sunglasses', 'Classic Sunglasses', 899, 'accessories'),
('backpack', 'Travel Backpack', 1599, 'accessories'),
('leather-tote', 'Leather Tote Bag', 2799, 'accessories'),
('aviator-sunglasses', 'Aviator Sunglasses', 1199, 'accessories'),
('perfume', 'Luxury Perfume', 3199, 'accessories'),
('denim-jeans', 'Denim Jeans', 1399, 'clothing'),
('black-tshirt', 'Black T-Shirt', 599, 'clothing'),
('denim-jacket', 'Denim Jacket', 2599, 'clothing'),
('hoodie', 'Cozy Hoodie', 1499, 'clothing'),
('formal-shirt', 'Formal Shirt', 1099, 'clothing'),
('summer-dress', 'Summer Dress', 1899, 'clothing'),
('leather-jacket', 'Leather Jacket', 5999, 'clothing'),
('sports-tshirt', 'Sports T-Shirt', 449, 'clothing');
