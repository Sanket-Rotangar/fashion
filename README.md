



## Recent Changes (August 2025)
*   ** Login **
*   **Admin Authentication:** Implemented a secure authentication system for the admin panel.
    *   Created a new `admin` model and associated routes for login.
    *   Used `bcryptjs` for hashing admin passwords to enhance security.
    *   Integrated JSON Web Tokens (JWT) for session management, with sessions expiring after 30 minutes.
    *   Added `adminAuth` middleware to protect all admin-only routes, ensuring only authenticated admins can access them.


# Fashion E-commerce Website

This is a full-stack e-commerce web application for an online fashion store. It features a customer-facing storefront for browsing and purchasing products, and an admin panel for managing the store.

## Features

### Customer-Facing Site

*   Browse featured products and new arrivals.
*   View product details.
*   Add products to a shopping cart.
*   View and manage the shopping cart.
*   User registration and login (to be implemented).
*   Newsletter signup.

### Admin Panel

*   Secure admin login and authentication.
*   Dashboard with an overview of the store.
*   Manage products (CRUD functionality to be implemented).
*   View and manage orders (to be implemented).
*   View and manage customers (to be implemented).
*   Analytics and reporting (to be implemented).

## Technologies Used

*   **Frontend:**
    *   HTML5
    *   CSS3
    *   JavaScript
    *   EJS (Embedded JavaScript) for templating
*   **Backend:**
    *   Node.js
    *   Express.js
    *   MongoDB with Mongoose
    *   JSON Web Tokens (JWT) for authentication
    *   `cookie-parser` for cookie management
    *   `axios` for HTTP requests
*   **Database:**
    *   MongoDB

## Installation and Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd fashion
    ```
3.  **Install frontend dependencies:**
    ```bash
    npm install
    ```
4.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```
5.  **Install backend dependencies:**
    ```bash
    npm install
    ```
6.  **Make sure you have MongoDB installed and running.**
7.  **Start the backend server:**
    ```bash
    npm run dev
    ```
8.  **Open a new terminal and navigate to the root directory of the project.**
9.  **Open `index.html` in your browser to view the application.**

## Project Structure

```
fashion/
├── .gitignore
├── index.html
├── package.json
├── README.md
├── script.js
└── backend/
    ├── .env
    ├── app.js
    ├── package.json
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── adminController.js
    │   ├── authController.js
    │   └── mainController.js
    ├── middleware/
    │   ├── auth.js
    │   └── adminAuth.js
    ├── models/
    │   ├── admin.js
    │   ├── cart.js
    │   ├── product.js
    │   ├── transaction.js
    │   └── user.js
    ├── public/
    │   ├── auth.css
    │   ├── style.css
    │   └── ...
    ├── routes/
    │   └── route.js
    └── views/
        ├── footer.ejs
        ├── login.ejs
        ├── navbar.ejs
        ├── register.ejs
        ├── admin/
        │   ├── Admin.ejs
        │   ├── dashboard.ejs
        │   ├── login.ejs
        │   ├── orders.ejs
        │   ├── products.ejs
        │   └── sidebar.ejs
        └── mainIndex/
            ├── Cart.ejs
            └── ...
```

## API Endpoints

*   `GET /`: Redirects to the products page.
*   `GET /login`: Renders the login page.
*   `POST /login`: Handles user login.
*   `GET /register`: Renders the registration page.
*   `POST /register`: Handles user registration.
*   `GET /logout`: Logs the user out.
*   `GET /products`: Displays all products on the homepage.
*   `POST /cart`: Adds a product to the shopping cart.
*   `GET /cart/:userId`: Displays the contents of a user's shopping cart.
*   `GET /admin/login`: Renders the admin login page.
*   `POST /admin/login`: Handles admin login.
*   `GET /admin/logout`: Logs the admin out.
*   `GET /admin`: Renders the admin dashboard (protected).
*   `GET /admin/:page`: Renders a specific page within the admin panel (protected).

