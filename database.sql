-- database.sql
CREATE DATABASE ecommerce;
USE ecommerce;

-- Categories table
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    quantity INT NOT NULL,
    discount DECIMAL(5, 2) DEFAULT 0,
    image VARCHAR(255),
    category_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);
-- Insert 10 categories
INSERT INTO categories (name, description, image) VALUES
('Electronics', 'Latest gadgets and electronic devices', 'electronics.jpg'),
('Clothing', 'Fashionable apparel for all ages', 'clothing.jpg'),
('Home & Kitchen', 'Everything for your home and kitchen', 'home_kitchen.jpg'),
('Books', 'Bestsellers and educational books', 'books.jpg'),
('Sports & Outdoors', 'Equipment for sports and outdoor activities', 'sports.jpg'),
('Beauty & Personal Care', 'Cosmetics and personal hygiene products', 'beauty.jpg'),
('Toys & Games', 'Fun toys and games for all ages', 'toys.jpg'),
('Automotive', 'Car accessories and maintenance products', 'automotive.jpg'),
('Health & Household', 'Health products and household essentials', 'health.jpg'),
('Grocery', 'Food items and daily essentials', 'grocery.jpg');

-- Insert 10 products for Electronics category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Smartphone X', 'Latest smartphone with 128GB storage', 799.99, 50, 10, 'smartphone_x.jpg', 1),
('Wireless Earbuds', 'Noise cancelling wireless earbuds', 149.99, 100, 5, 'earbuds.jpg', 1),
('4K Smart TV', '55-inch 4K Ultra HD Smart TV', 899.99, 30, 15, 'smart_tv.jpg', 1),
('Laptop Pro', 'Powerful laptop with 16GB RAM', 1299.99, 40, 0, 'laptop.jpg', 1),
('Smart Watch', 'Fitness tracking smartwatch', 199.99, 80, 10, 'smartwatch.jpg', 1),
('Bluetooth Speaker', 'Portable waterproof speaker', 79.99, 120, 0, 'speaker.jpg', 1),
('Tablet', '10-inch tablet with stylus', 349.99, 60, 5, 'tablet.jpg', 1),
('Gaming Console', 'Next-gen gaming console', 499.99, 25, 0, 'console.jpg', 1),
('DSLR Camera', '24MP DSLR camera with lens kit', 699.99, 35, 10, 'camera.jpg', 1),
('Wireless Router', 'High-speed dual-band router', 129.99, 90, 0, 'router.jpg', 1);

-- Insert 10 products for Clothing category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Men\'s T-Shirt', 'Cotton crew neck t-shirt', 19.99, 200, 0, 'tshirt.jpg', 2),
('Women\'s Jeans', 'Slim fit denim jeans', 49.99, 150, 10, 'jeans.jpg', 2),
('Winter Jacket', 'Waterproof insulated jacket', 129.99, 80, 15, 'jacket.jpg', 2),
('Running Shoes', 'Lightweight running shoes', 89.99, 120, 5, 'shoes.jpg', 2),
('Dress Shirt', 'Formal cotton dress shirt', 39.99, 180, 0, 'shirt.jpg', 2),
('Summer Dress', 'Floral print summer dress', 59.99, 90, 10, 'dress.jpg', 2),
('Athletic Shorts', 'Moisture-wicking sports shorts', 29.99, 200, 0, 'shorts.jpg', 2),
('Wool Socks', 'Pack of 3 wool blend socks', 24.99, 300, 0, 'socks.jpg', 2),
('Leather Belt', 'Genuine leather belt', 34.99, 150, 5, 'belt.jpg', 2),
('Knit Sweater', 'Warm wool knit sweater', 69.99, 100, 10, 'sweater.jpg', 2);

-- Insert 10 products for Home & Kitchen category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Non-Stick Pan Set', '3-piece non-stick cookware set', 89.99, 70, 10, 'pans.jpg', 3),
('Air Fryer', 'Digital touchscreen air fryer', 119.99, 50, 15, 'airfryer.jpg', 3),
('Blender', 'High-powered kitchen blender', 79.99, 60, 0, 'blender.jpg', 3),
('Dinnerware Set', '16-piece ceramic dinner set', 129.99, 40, 5, 'dinnerware.jpg', 3),
('Coffee Maker', 'Programmable coffee machine', 69.99, 80, 0, 'coffeemaker.jpg', 3),
('Bed Sheets', 'Queen size 100% cotton sheets', 59.99, 120, 10, 'sheets.jpg', 3),
('Vacuum Cleaner', 'Bagless upright vacuum', 199.99, 30, 20, 'vacuum.jpg', 3),
('Food Storage', '20-piece food container set', 39.99, 150, 0, 'storage.jpg', 3),
('Knife Set', '8-piece stainless steel knives', 89.99, 50, 5, 'knives.jpg', 3),
('Table Lamp', 'Modern LED table lamp', 49.99, 100, 0, 'lamp.jpg', 3);

-- Insert 10 products for Books category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Bestseller Novel', 'Latest fiction bestseller', 14.99, 200, 10, 'novel.jpg', 4),
('Cookbook', '200 easy recipes for beginners', 24.99, 150, 0, 'cookbook.jpg', 4),
('Self-Help Guide', 'Personal development guide', 19.99, 180, 5, 'selfhelp.jpg', 4),
('Children\'s Book', 'Illustrated storybook for kids', 12.99, 250, 0, 'kidsbook.jpg', 4),
('Science Textbook', 'College level physics textbook', 129.99, 80, 15, 'textbook.jpg', 4),
('History Book', 'World history encyclopedia', 34.99, 120, 0, 'history.jpg', 4),
('Art Book', 'Famous paintings collection', 49.99, 100, 10, 'artbook.jpg', 4),
('Language Dictionary', 'Comprehensive bilingual dictionary', 29.99, 150, 0, 'dictionary.jpg', 4),
('Poetry Collection', 'Award-winning poetry anthology', 17.99, 180, 5, 'poetry.jpg', 4),
('Business Book', 'Entrepreneurship strategies', 22.99, 160, 0, 'business.jpg', 4);

-- Insert 10 products for Sports & Outdoors category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Yoga Mat', 'Non-slip premium yoga mat', 29.99, 150, 10, 'yogamat.jpg', 5),
('Running Shoes', 'Cushioned running shoes', 99.99, 100, 15, 'runningshoes.jpg', 5),
('Tent', '4-person camping tent', 199.99, 40, 20, 'tent.jpg', 5),
('Dumbbell Set', 'Adjustable weight set', 149.99, 60, 0, 'dumbbells.jpg', 5),
('Bicycle', 'Mountain bike with 21 speeds', 499.99, 25, 10, 'bike.jpg', 5),
('Fishing Rod', 'Spinning fishing rod combo', 79.99, 80, 5, 'fishingrod.jpg', 5),
('Basketball', 'Official size basketball', 39.99, 120, 0, 'basketball.jpg', 5),
('Hiking Backpack', '50L waterproof backpack', 89.99, 70, 10, 'backpack.jpg', 5),
('Golf Clubs', 'Complete golf club set', 399.99, 30, 15, 'golfclubs.jpg', 5),
('Jump Rope', 'Weighted speed jump rope', 19.99, 200, 0, 'jumprope.jpg', 5);

-- Insert 10 products for Beauty & Personal Care category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Facial Cleanser', 'Gentle daily face wash', 14.99, 200, 0, 'cleanser.jpg', 6),
('Moisturizer', 'Hydrating face cream', 24.99, 180, 10, 'moisturizer.jpg', 6),
('Shampoo', 'Volumizing shampoo', 12.99, 250, 5, 'shampoo.jpg', 6),
('Perfume', 'Eau de parfum 50ml', 59.99, 100, 15, 'perfume.jpg', 6),
('Razor', '5-blade men\'s razor', 19.99, 300, 0, 'razor.jpg', 6),
('Hair Dryer', 'Ionic hair dryer', 49.99, 80, 10, 'hairdryer.jpg', 6),
('Makeup Palette', '12-color eyeshadow palette', 29.99, 150, 5, 'makeup.jpg', 6),
('Toothbrush', 'Electric toothbrush', 39.99, 120, 20, 'toothbrush.jpg', 6),
('Sunscreen', 'SPF 50 broad spectrum', 17.99, 180, 0, 'sunscreen.jpg', 6),
('Nail Polish', 'Long-lasting nail color', 9.99, 250, 0, 'nailpolish.jpg', 6);

-- Insert 10 products for Toys & Games category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Building Blocks', '100-piece construction set', 29.99, 150, 10, 'blocks.jpg', 7),
('Board Game', 'Family strategy game', 39.99, 100, 15, 'boardgame.jpg', 7),
('Doll Set', 'Fashion doll with accessories', 24.99, 120, 5, 'doll.jpg', 7),
('Remote Control Car', 'Rechargeable RC car', 49.99, 80, 0, 'rccar.jpg', 7),
('Puzzle', '1000-piece jigsaw puzzle', 19.99, 200, 0, 'puzzle.jpg', 7),
('Action Figure', 'Collectible superhero figure', 14.99, 250, 5, 'actionfigure.jpg', 7),
('Science Kit', 'Kids science experiment kit', 34.99, 90, 10, 'sciencekit.jpg', 7),
('Plush Toy', 'Soft stuffed animal', 12.99, 300, 0, 'plush.jpg', 7),
('Card Game', 'Popular card game', 9.99, 400, 0, 'cards.jpg', 7),
('Art Set', 'Complete drawing kit', 29.99, 150, 5, 'artset.jpg', 7);

-- Insert 10 products for Automotive category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Car Phone Mount', 'Dashboard phone holder', 14.99, 200, 0, 'phonemount.jpg', 8),
('Jump Starter', 'Portable car battery charger', 99.99, 50, 15, 'jumpstarter.jpg', 8),
('Car Vacuum', '12V portable car vacuum', 39.99, 80, 10, 'carvacuum.jpg', 8),
('Tire Pressure Gauge', 'Digital tire pressure monitor', 19.99, 150, 0, 'tiregauge.jpg', 8),
('Car Wax', 'Premium liquid car wax', 24.99, 120, 5, 'carwax.jpg', 8),
('Seat Covers', 'Universal front seat covers', 49.99, 100, 10, 'seatcovers.jpg', 8),
('Oil Filter', 'Premium engine oil filter', 12.99, 300, 0, 'oilfilter.jpg', 8),
('Car Charger', 'Dual USB car charger', 9.99, 250, 0, 'carcharger.jpg', 8),
('Windshield Cover', 'Frost protection cover', 29.99, 150, 5, 'windshieldcover.jpg', 8),
('Cleaning Kit', 'Complete car cleaning set', 34.99, 120, 10, 'cleaningkit.jpg', 8);

-- Insert 10 products for Health & Household category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Thermometer', 'Digital oral thermometer', 12.99, 200, 0, 'thermometer.jpg', 9),
('First Aid Kit', '50-piece emergency kit', 24.99, 100, 10, 'firstaid.jpg', 9),
('Air Purifier', 'HEPA air purifier', 149.99, 40, 15, 'airpurifier.jpg', 9),
('Blood Pressure Monitor', 'Digital arm monitor', 49.99, 80, 5, 'bloodpressure.jpg', 9),
('Humidifier', 'Ultrasonic cool mist humidifier', 59.99, 60, 10, 'humidifier.jpg', 9),
('Massage Gun', 'Percussion muscle massager', 129.99, 50, 20, 'massagegun.jpg', 9),
('Detergent', 'Eco-friendly laundry detergent', 14.99, 300, 0, 'detergent.jpg', 9),
('Toilet Paper', '24-pack premium toilet paper', 29.99, 200, 5, 'toiletpaper.jpg', 9),
('Hand Soap', 'Antibacterial liquid soap', 9.99, 400, 0, 'handsoap.jpg', 9),
('Trash Bags', 'Heavy-duty 30-gallon bags', 19.99, 250, 0, 'trashbags.jpg', 9);

-- Insert 10 products for Grocery category
INSERT INTO products (name, description, price, quantity, discount, image, category_id) VALUES
('Organic Coffee', 'Premium ground coffee', 12.99, 150, 10, 'coffee.jpg', 10),
('Granola Bars', 'Pack of 12 healthy bars', 9.99, 200, 0, 'granola.jpg', 10),
('Olive Oil', 'Extra virgin olive oil', 19.99, 120, 5, 'oliveoil.jpg', 10),
('Pasta', 'Whole wheat pasta 1kg', 4.99, 300, 0, 'pasta.jpg', 10),
('Canned Soup', 'Variety pack of 6 cans', 14.99, 180, 10, 'soup.jpg', 10),
('Dark Chocolate', '85% cocoa dark chocolate', 7.99, 250, 0, 'chocolate.jpg', 10),
('Almonds', 'Raw almonds 500g', 12.99, 150, 5, 'almonds.jpg', 10),
('Honey', 'Pure organic honey', 10.99, 200, 0, 'honey.jpg', 10),
('Tea Bags', 'Assorted tea 100 bags', 8.99, 250, 0, 'tea.jpg', 10),
('Rice', 'Basmati rice 5kg', 15.99, 120, 10, 'rice.jpg', 10);