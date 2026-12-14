# HargoShop – Full Stack E-Commerce Web Application with Secure Payment Gateway Integration

HargoShop is a full-stack e-commerce web application that provides a simple online shopping experience. Users can browse products, manage their shopping cart, place orders, and make payments through Razorpay integration.

## Features

- Display and browse electronic products.
- Add and remove products from the shopping cart.
- View cart items and calculate the total price.
- Razorpay payment gateway integration.
- Payment order creation and signature verification.
- Order history with payment details.
- Persistent cart and order data using browser LocalStorage.

## Technologies Used

**Frontend:**        HTML, CSS, JavaScript
**Backend:**         Node.js, Express.js
**Payment Gateway:** Razorpay
**Storage:**         Browser LocalStorage
**Other:**           REST APIs, Git, GitHub

## Project Structure

```text
HargoShop/
│
├── backend/
│   ├── server.js
|   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── index.html
│   ├── cart.html
│   ├── orders.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/HargoShop.git
```

**2. Navigate to the backend folder**
```bash
cd HargoShop/backend
```

**3. Install dependencies**
```bash
npm install
```

**4. Configure environment variables**
Create a `.env` file in the backend folder:
```env
PORT=5000
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**5. Start the backend server**
```bash
node server.js
```

**6. Run the frontend**
Open `frontend/index.html` using VS Code Live Server.

## Payment Integration

Razorpay is integrated to handle payment order creation and payment signature verification. The application supports testing payment success and failure scenarios using Razorpay Test Mode.

## Author
```bash
J Harsha
Electronics and Communication Engineering Graduate
Bengaluru, India
```
