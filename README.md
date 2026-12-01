# 🏡 WonderLust – Stay Anywhere, Experience Everywhere

WonderLust is an Airbnb-inspired accommodation booking platform where users can explore destinations, discover unique properties, create listings, and share their travel experiences.

## 🚀 Features

- **User Authentication:** Secure signup and login using Passport.js.
- **Session Management:** Persistent user sessions using Express Session and MongoDB.
- **Listing Management:** Create, view, edit, and delete property listings (CRUD).
- **Authorization:** Only listing owners can edit or delete their listings.
- **Image Upload:** Upload and store listing images using Cloudinary.
- **Search Destinations:** Search listings by location with case-insensitive matching.
- **Interactive Maps:** Display listing locations using Mapbox.
- **Reviews & Ratings:** Users can add, view, and delete reviews.
- **Flash Messages:** Display success and error notifications.
- **Input Validation:** Validate listing and review data using Joi.
- **Responsive UI:** Bootstrap-based interface.

## 🛠️ Tech Stack

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- EJS
- Passport.js

**Frontend**
- HTML5
- CSS3
- JavaScript
- Bootstrap

**Services & Tools**
- Cloudinary – Image storage
- Mapbox – Maps and geocoding
- Express Session – Session management
- Connect Mongo – MongoDB session storage
- Git & GitHub – Version control

## 📁 Project Structure

```text
WonderLust/
│
├── controllers/
├── init/
├── middleware/
├── models/
├── public/
│   ├── css/
│   └── js/
├── routes/
├── utils/
├── views/
│   ├── includes/
│   ├── layout/
│   └── users/
│
├── .gitignore
├── cloudConfig.js
├── package.json
├── package-lock.json
├── schema.js
└── server.js
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/ApurvaWaghmode/WonderLust.git
```

### 2. Navigate to the project directory

```bash
cd WonderLust
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
ATLASTDB_URL=your_mongodb_atlas_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_token
```

Replace the placeholder values with your own credentials.

### 5. Start the application

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

## 🔐 Security

- Environment variables are stored in `.env`.
- Sensitive credentials should never be committed to GitHub.
- Authentication and authorization protect listing and review operations.
- Server-side validation is implemented for user-submitted data.

## 📸 Screenshots

### Homepage
![Homepage](screenshots/home_page.png)

### Listing Details
![Listing Details](screenshots/listing_details.png)

### Create New Listing
![New Listing](screenshots/new_listing.png)

### Login
![Login](screenshots/login.png)

### Interactive Map
![Map](screenshots/map.png)
## 👨‍💻 Author

**Apurva Waghmode**

- GitHub: https://github.com/ApurvaWaghmode

---

⭐ If you find this project interesting, consider giving it a star!
