# Luxe Interiors - Interior Design Website

A full-stack interior design website with an admin dashboard for managing products.

## 🎯 Project Overview

This is a modern interior design website similar to dlifeinteriors.com, featuring:
- **Frontend**: React.js with Tailwind CSS
- **Backend**: Node.js + Express + MongoDB
- **Admin Dashboard**: Protected JWT-based authentication
- **Image Upload**: Cloudinary integration
- **Features**: CRUD operations, search, filter, pagination

## 📁 Project Structure

```
interior-design-website/
├── client/                 # React frontend
│   ├── public/            # Static files
│   └── src/
│       ├── components/    # Reusable components
│       ├── pages/         # Page components
│       ├── services/      # API services
│       ├── store/         # Zustand state management
│       ├── hooks/         # Custom React hooks
│       └── utils/         # Helper functions
│
└── server/                # Node.js backend
    ├── src/
    │   ├── controllers/   # Route controllers
    │   ├── middleware/    # Auth, validation, error handling
    │   ├── models/        # MongoDB models
    │   ├── routes/        # API routes
    │   └── utils/         # Cloudinary, helpers
    └── uploads/           # Temporary upload storage
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

### 1. Clone and Install Dependencies

```bash
cd interior-design-website

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Configuration

#### Server (.env)
```
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/interior_design?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Admin Credentials
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

#### Client (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

### 3. Setup Database

```bash
cd server
npm run seed  # Creates initial admin user
```

### 4. Run the Application

```bash
# Terminal 1 - Start server
cd server
npm run dev

# Terminal 2 - Start client
cd client
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Admin Login: http://localhost:3000/admin/login

## 🔐 Default Admin Credentials

- **Email**: admin@example.com
- **Password**: admin123

> ⚠️ Change these credentials immediately after first login!

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Update password
- `POST /api/auth/logout` - Logout

### Products
- `GET /api/products` - List products (with filters, pagination)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories` - Get categories
- `GET /api/products/featured` - Get featured products
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)
- `PATCH /api/products/:id/toggle-status` - Toggle status (Admin only)

### Health Check
- `GET /api/health` - Server health status

## 🎨 Features

### Frontend
- Responsive design (mobile + desktop)
- Smooth animations with Framer Motion
- Image gallery with lightbox
- Search and filter products
- SEO-friendly URLs
- Loading states and error handling

### Admin Dashboard
- JWT-based authentication
- Product management (CRUD)
- Image upload with Cloudinary
- Category management
- Status management (active/inactive/draft)
- Featured products toggle
- Search and pagination
- Responsive admin interface

### Backend
- RESTful API structure
- Password hashing with bcrypt
- JWT authentication middleware
- Input validation
- Error handling
- Security headers with Helmet
- Rate limiting
- Cloudinary image integration

## 🚀 Deployment

### Backend Deployment (Render/Railway)

1. Push code to GitHub
2. Create new service on Render/Railway
3. Set environment variables in dashboard
4. Deploy

### Frontend Deployment (Vercel/Netlify)

```bash
cd client
npm run build
```

1. Connect GitHub repo to Vercel/Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variables
5. Deploy

### MongoDB Atlas Setup

1. Create cluster on MongoDB Atlas
2. Add database user
3. Whitelist IP addresses (0.0.0.0/0 for all)
4. Get connection string
5. Add to server environment variables

### Cloudinary Setup

1. Create account on Cloudinary
2. Get cloud name, API key, and API secret
3. Add to server environment variables

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router 6
- Tailwind CSS
- Framer Motion
- TanStack Query (React Query)
- Zustand (State Management)
- Lucide React (Icons)
- React Hot Toast (Notifications)
- Yet Another React Lightbox

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs (Password hashing)
- Cloudinary (Image storage)
- Multer (File upload)
- Helmet (Security)
- Express Rate Limit
- Express Validator

## 📝 Environment Variables Reference

### Required Server Variables
| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb+srv://... |
| JWT_SECRET | Secret key for JWT | super_secret_key |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name | mycloud |
| CLOUDINARY_API_KEY | Cloudinary API key | 123456789 |
| CLOUDINARY_API_SECRET | Cloudinary API secret | abcdefghijk |
| PORT | Server port | 5000 |

### Optional Server Variables
| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment mode | development |
| CLIENT_URL | Frontend URL | http://localhost:3000 |
| ADMIN_EMAIL | Default admin email | admin@example.com |
| ADMIN_PASSWORD | Default admin password | admin123 |

## 🔒 Security Features

- Password hashing with bcrypt (12 salt rounds)
- JWT token authentication
- Protected admin routes
- Rate limiting (100 requests per 15 minutes)
- Security headers with Helmet
- CORS configuration
- Input validation with express-validator
- File type and size validation

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB connection fails**
   - Check MONGODB_URI format
   - Verify IP whitelist in Atlas
   - Check network access

2. **Image upload fails**
   - Verify Cloudinary credentials
   - Check file size (max 10MB)
   - Ensure file type is allowed

3. **Admin login fails**
   - Run `npm run seed` to create admin
   - Check credentials match .env
   - Clear browser localStorage

4. **CORS errors**
   - Verify CLIENT_URL matches frontend URL
   - Check for trailing slashes

## 📄 License

MIT License

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

For support, email info@luxeinteriors.com or open an issue.

---

Built with ❤️ by Luxe Interiors Team
