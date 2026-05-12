CREATE DATABASE IF NOT EXISTS cake_shop;
USE cake_shop;

CREATE TABLE cakes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  image_url VARCHAR(255),
  price_small DECIMAL(10,2) NOT NULL,
  price_medium DECIMAL(10,2) NOT NULL,
  price_large DECIMAL(10,2) NOT NULL
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  cake_id INT NOT NULL,
  size ENUM('small','medium','large') NOT NULL,
  pickup_time DATETIME NOT NULL,
  comments TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cake_id) REFERENCES cakes(id)
);

INSERT INTO cakes (name, description, price_small, price_medium, price_large) VALUES
('经典草莓奶油蛋糕', '新鲜草莓搭配轻盈奶油', 128.00, 198.00, 258.00),
('比利时巧克力蛋糕', '浓郁黑巧克力慕斯夹心', 158.00, 228.00, 298.00);