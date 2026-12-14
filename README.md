# Vtours — Full-Stack Travel Listing & Review Platform

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)
![Mapbox](https://img.shields.io/badge/Mapbox-000000?style=for-the-badge&logo=mapbox&logoColor=white)

**Vtours** is a full-stack property rental and travel listing web application built using the **MVC (Model-View-Controller)** architecture. Users can explore travel destinations, publish and manage property listings with cloud-hosted images, leave ratings and reviews, and view interactive property locations on a map.

---

## Key Features

- **Full CRUD for Listings:** Create, view, update, and delete travel property listings with RESTful routing.
- **User Authentication & Authorization:** Secure signup, login, and logout powered by **Passport.js**, with persistent MongoDB-backed sessions (`connect-mongo`) and ownership-based access control.
- **Reviews & Ratings:** Authenticated users can post and delete reviews for any listing, with cascading cleanup when a listing is removed.
- **Cloud Image Uploads:** Seamless image upload and storage integration using **Multer** and **Cloudinary**.
- **Interactive Maps & Geocoding:** Automatic address geocoding and interactive location markers powered by the **Mapbox API**.
- **Server-Side Validation & Error Handling:** Robust schema validation using **Joi** combined with custom Express error-handling middleware and flash notifications.
- **Responsive UI:** Clean, mobile-friendly interface built with **EJS** templates and **Bootstrap**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Frontend** | EJS, EJS-Mate, HTML5, CSS3, Bootstrap |
| **Authentication & Sessions** | Passport.js, Passport-Local-Mongoose, Express-Session, Connect-Mongo |
| **Validation** | Joi |
| **File Storage** | Multer, Cloudinary |
| **Maps & Geocoding** | Mapbox GL JS, Mapbox Geocoding API |

---

## Project Structure (MVC)

```text
Vtours/
├── controllers/        # Route handler logic (listings, reviews, users)
├── models/             # Mongoose schemas (Listing, Review, User)
├── routes/             # Express routers
├── views/              # EJS templates & layouts
├── public/             # Static assets (CSS, client-side JS)
├── utils/              # Custom error classes and async wrappers
├── cloudConfig.js      # Cloudinary & Multer storage configuration
├── middleware.js       # Auth, ownership, and Joi validation middleware
├── schema.js           # Joi validation schemas
├── app.js              # Application entry point
└── package.json
```

---

## Getting Started (Local Setup)

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas)
- A [Cloudinary](https://cloudinary.com/) account (for image uploads)
- A [Mapbox](https://www.mapbox.com/) account (for map tiles & geocoding)

### 2. Clone the Repository
```bash
git clone https://github.com/agam-nigam/Vtours.git
cd Vtours
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Create a `.env` file in the root directory and add the following keys:

```env
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_public_token

ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret_key
```

### 5. Run the Application
```bash
node app.js
```
*(Or use `nodemon app.js` for development.)*

Once running, open your browser and visit:
```text
http://localhost:8080/listings
```

---

## Author

**Agam Nigam**
- GitHub: [@agam-nigam](https://github.com/agam-nigam)
- LinkedIn: [linkedin.com/in/agam-n](https://www.linkedin.com/in/agam-n)
- Email: wrk.agam@gmail.com