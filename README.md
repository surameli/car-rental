# Kibur Car Rental System 🚗

A full-stack car rental management system designed to make renting and managing vehicles easier. The platform allows customers to explore available cars, make bookings, and manage their rentals, while owners can manage vehicles and monitor rental activities through a dedicated dashboard.

## ✨ Features

### Customer Features
- Browse available rental cars.
- View detailed car information.
- Search and explore available vehicles.
- Book cars online.
- Manage rental bookings.
- User authentication and authorization.

### Owner Dashboard
- Add, update, and delete vehicle listings.
- Manage car availability.
- Monitor customer bookings.
- Manage rental activities.
- View important rental information.

## 🛠️ Technologies Used

### Frontend
- React 19
- Vite
- React Router
- Tailwind CSS 4
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication

### Other Tools & Services
- ImageKit – Image storage and optimization
- Git & GitHub – Version control
- Vercel – Deployment

## 📁 Project Structure

```text
kibur-car-rental/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── assets/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
│
└── README.md
```

*Note: Adjust the folder structure to match your actual repository.*

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd kibur-car-rental
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in your server directory and configure the required variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url
```

Add any additional environment variables required by your application.

### 5. Run the Application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🎯 Project Goals

The main goal of this project was to build a practical car rental platform while gaining hands-on experience in:

- Building responsive user interfaces with React.
- Integrating frontend applications with REST APIs.
- Implementing authentication and authorization.
- Managing application data with MongoDB.
- Developing dashboard functionality.
- Debugging and solving real-world development problems.

## 👨‍💻 Developer

**Surafel Melliyon**

Junior Full-Stack Developer | React Developer

- GitHub: [@surameli](https://github.com/surameli)
- LinkedIn: [Surafel Melliyon](https://www.linkedin.com/in/surafel-melliyon-259b04320/)

---

⭐ If you find this project interesting, feel free to star the repository!
