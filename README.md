# University E-Commerce Backend

A RESTful backend API for a University E-Commerce application, built using Node.js, Express.js, and MongoDB.

This backend manages universities, departments, products, user registration, authentication, and image uploads.

## 🚀 Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript (ES Modules)
- Multer (Image Uploads)
- CORS
- dotenv

## ✨ Features

- University Management (Create, Read, Update, Delete)
- Department Management
- Product Management
- User Registration and Login
- Multiple Product Image Uploads
- University and Department Image Uploads
- MongoDB Database Integration
- RESTful API Architecture

## 📁 Project Structure

```text
server/
│
├── Controllers/
│   ├── Department.js
│   ├── Product.js
│   ├── University.js
│   └── User.js
│
├── models/
│   ├── Product.js
│   ├── User.js
│   ├── department.js
│   └── university.js
│
├── uploadPrd/
├── uploadsDep/
├── uploadsUniv/
│
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 🔗 API Endpoints

### University APIs

| Method | Endpoint      | Description       |
| ------ | ------------- | ----------------- |
| POST   | `/university` | Create university |
| GET    | `/university` | Get universities  |
| PUT    | `/university` | Update university |
| DELETE | `/university` | Delete university |

### Department APIs

| Method | Endpoint      | Description                   |
| ------ | ------------- | ----------------------------- |
| POST   | `/department` | Create department             |
| GET    | `/department` | Get departments by university |
| PUT    | `/department` | Update department             |
| DELETE | `/department` | Delete department             |

### Product APIs

| Method | Endpoint         | Description                |
| ------ | ---------------- | -------------------------- |
| POST   | `/product`       | Create product             |
| GET    | `/product`       | Get products by department |
| PUT    | `/product`       | Update product             |
| DELETE | `/product`       | Delete product             |
| GET    | `/productDetail` | Get product details        |

### User APIs

| Method | Endpoint    | Description   |
| ------ | ----------- | ------------- |
| POST   | `/register` | Register user |
| POST   | `/login`    | User login    |

## 🖼️ Image Uploads

Multer is used to handle image uploads.

- University images: `uploadsUniv/`
- Department images: `uploadsDep/`
- Product images: `uploadPrd/`

Product image uploads support multiple images using the `images` field.

University and department image uploads use the `image` field.

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/tusharsharma898/University-Ecommerce-Node-Backend.git
```

### 2. Navigate to the project directory

```bash
cd University-Ecommerce-Node-Backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

```env
PORT=your_port
DB_HOST=your_mongodb_connection_string
```

Replace the placeholders with your actual configuration values.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 5. Start the server

```bash
npm start
```

The server connects to MongoDB and starts listening on the configured port.

## 🔗 Related Repository

**React Frontend:** Coming soon.

## 👨‍💻 Author

**Tushar Sharma**

GitHub: [tusharsharma898](https://github.com/tusharsharma898)
