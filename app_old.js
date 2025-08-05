const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcrypt');

const app = express();
const port = 3040;

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '12345',
    database: 'ecommerce_'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connected to MySQL database');
});

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // set to true if using HTTPS
}));

// Set view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'html');
app.engine('html', require('ejs').renderFile);

// Authentication middleware
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.redirect('/signin');
};

// Format price helper function
const formatPrice = (price) => {
    return parseFloat(price).toFixed(2);
};

// Routes
app.get('/', isAuthenticated, (req, res) => {
    db.query('SELECT * FROM categories LIMIT 10', (err, categories) => {
        if (err) throw err;
        res.render('home.html', { 
            categories,
            title: 'Home',
            user: req.session.user,
            formatPrice
        });
    });
});

// Signin routes
app.get('/signin', (req, res) => {
    if (req.session.user) {
        return res.redirect('/');
    }
    res.render('signin.html', { 
        title: 'Sign In',
        error: req.query.error 
    });
});

app.post('/signin', (req, res) => {
    const { email, password } = req.body;
    
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) {
            return res.render('signin.html', { 
                title: 'Sign In',
                error: 'Database error occurred' 
            });
        }
        
        if (results.length === 0) {
            return res.render('signin.html', { 
                title: 'Sign In',
                error: 'Invalid email or password' 
            });
        }
        
        const user = results[0];
        
        try {
            const passwordMatch = await bcrypt.compare(password, user.password);
            
            if (passwordMatch) {
                req.session.user = {
                    id: user.id,
                    firstName: user.first_name,
                    lastName: user.last_name,
                    email: user.email
                };
                return res.redirect('/');
            } else {
                return res.render('signin.html', { 
                    title: 'Sign In',
                    error: 'Invalid email or password' 
                });
            }
        } catch (err) {
            return res.render('signin.html', { 
                title: 'Sign In',
                error: 'Authentication error occurred' 
            });
        }
    });
});

// Signup routes
app.get('/signup', (req, res) => {
    if (req.session.user) {
        return res.redirect('/');
    }
    res.render('signup.html', { title: 'Sign Up' });
});

app.post('/signup', async (req, res) => {
    const { firstName, lastName, dob, email, password, confirmPassword } = req.body;
    
    // Basic validation
    if (password !== confirmPassword) {
        return res.render('signup.html', { 
            title: 'Sign Up',
            error: 'Passwords do not match' 
        });
    }
    
    if (password.length < 8) {
        return res.render('signup.html', { 
            title: 'Sign Up',
            error: 'Password must be at least 8 characters' 
        });
    }
    
    // Check if email exists
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) {
            return res.render('signup.html', { 
                title: 'Sign Up',
                error: 'Database error occurred' 
            });
        }
        
        if (results.length > 0) {
            return res.render('signup.html', { 
                title: 'Sign Up',
                error: 'Email already exists' 
            });
        }
        
        try {
            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);
            
            // Insert new user
            db.query(
                'INSERT INTO users (first_name, last_name, dob, email, password) VALUES (?, ?, ?, ?, ?)',
                [firstName, lastName, dob, email, hashedPassword],
                (err, result) => {
                    if (err) {
                        return res.render('signup.html', { 
                            title: 'Sign Up',
                            error: 'Error creating user' 
                        });
                    }
                    
                    // Redirect to signin with success message
                    res.redirect('/signin?signup=success');
                }
            );
        } catch (err) {
            return res.render('signup.html', { 
                title: 'Sign Up',
                error: 'Error processing your request' 
            });
        }
    });
});

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/');
        }
        res.redirect('/signin');
    });
});

// Products with pagination and search (protected route)
app.get('/products', isAuthenticated, (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;
    const searchQuery = req.query.q || '';

    // Base query for counting and fetching
    let countQuery = 'SELECT COUNT(*) as total FROM products p LEFT JOIN categories c ON p.category_id = c.id';
    let fetchQuery = `
        SELECT 
            p.*,
            c.name as category_name,
            CAST(p.price AS DECIMAL(10,2)) as formatted_price
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
    `;

    // Add search conditions if query exists
    const searchConditions = [];
    const queryParams = [];
    
    if (searchQuery) {
        searchConditions.push('(p.name LIKE ? OR p.description LIKE ?)');
        queryParams.push(`%${searchQuery}%`, `%${searchQuery}%`);
    }

    if (searchConditions.length > 0) {
        const whereClause = ' WHERE ' + searchConditions.join(' AND ');
        countQuery += whereClause;
        fetchQuery += whereClause;
    }

    // Add pagination to fetch query
    fetchQuery += ' LIMIT ? OFFSET ?';
    queryParams.push(limit, offset);

    // Get total count
    db.query(countQuery, queryParams.slice(0, -2), (err, countResult) => {
        if (err) throw err;
        
        const totalProducts = countResult[0].total;
        const totalPages = Math.ceil(totalProducts / limit);

        // Get paginated products
        db.query(fetchQuery, queryParams, (err, products) => {
            if (err) throw err;
            
            // Process products for display
            const processedProducts = products.map(product => ({
                ...product,
                display_price: formatPrice(product.price),
                display_discount_price: product.discount > 0 
                    ? formatPrice(product.price * (1 - product.discount / 100))
                    : null
            }));

            res.render('products.html', { 
                products: processedProducts,
                currentPage: page,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
                searchQuery,
                title: searchQuery ? `Search Results for "${searchQuery}"` : 'All Products',
                user: req.session.user,
                formatPrice
            });
        });
    });
});

// Products by category with search (protected route)
app.get('/categories/:id/products', isAuthenticated, (req, res) => {
    const categoryId = req.params.id;
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;
    const searchQuery = req.query.q || '';

    // Base query for counting and fetching
    let countQuery = 'SELECT COUNT(*) as total FROM products p WHERE p.category_id = ?';
    let fetchQuery = `
        SELECT 
            p.*,
            c.name as category_name,
            CAST(p.price AS DECIMAL(10,2)) as formatted_price
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE p.category_id = ?
    `;

    // Add search conditions if query exists
    const queryParams = [categoryId];
    const countParams = [categoryId];
    
    if (searchQuery) {
        fetchQuery += ' AND (p.name LIKE ? OR p.description LIKE ?)';
        queryParams.push(`%${searchQuery}%`, `%${searchQuery}%`);
        countQuery += ' AND (name LIKE ? OR description LIKE ?)';
        countParams.push(`%${searchQuery}%`, `%${searchQuery}%`);
    }

    // Add pagination to fetch query
    fetchQuery += ' LIMIT ? OFFSET ?';
    queryParams.push(limit, offset);

    // Get total count
    db.query(countQuery, countParams, (err, countResult) => {
        if (err) throw err;
        
        const totalProducts = countResult[0].total;
        const totalPages = Math.ceil(totalProducts / limit);

        // Get paginated products
        db.query(fetchQuery, queryParams, (err, products) => {
            if (err) throw err;
            
            // Process products for display
            const processedProducts = products.map(product => ({
                ...product,
                display_price: formatPrice(product.price),
                display_discount_price: product.discount > 0 
                    ? formatPrice(product.price * (1 - product.discount / 100))
                    : null
            }));

            db.query('SELECT * FROM categories WHERE id = ?', [categoryId], (err, category) => {
                if (err) throw err;
                
                res.render('products.html', { 
                    products: processedProducts,
                    category: category[0],
                    currentPage: page,
                    totalPages,
                    hasNextPage: page < totalPages,
                    hasPrevPage: page > 1,
                    searchQuery,
                    title: searchQuery 
                        ? `Search in ${category[0].name}: "${searchQuery}"` 
                        : `${category[0].name} Products`,
                    user: req.session.user,
                    formatPrice
                });
            });
        });
    });
});

// Product details (protected route)
app.get('/products/:id', isAuthenticated, (req, res) => {
    const productId = req.params.id;
    
    db.query(`
        SELECT 
            p.*,
            c.name as category_name,
            CAST(p.price AS DECIMAL(10,2)) as formatted_price
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.id = ?
    `, [productId], (err, product) => {
        if (err) throw err;
        
        if (product.length === 0) {
            return res.status(404).send('Product not found');
        }
        
        // Process the product data
        const processedProduct = {
            ...product[0],
            display_price: Number(product[0].price).toFixed(2),
            display_discount_price: product[0].discount > 0 
                ? (Number(product[0].price) * (1 - Number(product[0].discount) / 100)).toFixed(2)
                : null
        };

        res.render('product-details.html', { 
            product: processedProduct,
            title: product[0].name,
            user: req.session.user
        });
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});