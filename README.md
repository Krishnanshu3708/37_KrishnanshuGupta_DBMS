# 🏥 Complete Hospital Patient Management System

A full-stack hospital management application with React frontend, Node.js backend, and MySQL database. Features patient registration, appointment scheduling, prescription management, and billing with role-based dashboards for patients, doctors, and administrators.

## ✨ Features

### 👥 Patient Dashboard

- View medical history and appointments
- Browse prescriptions and medications
- Track billing and payments
- Book new appointments with doctors

### 👨‍⚕️ Doctor Dashboard

- Manage daily appointments schedule
- View patient information
- Add prescriptions and medications
- Track appointment status

### 👑 Admin Dashboard

- Hospital statistics and analytics
- Manage patients, doctors, and appointments
- View billing reports and revenue
- System overview and management

### 🔐 Authentication

- Mock authentication for demo purposes
- Role-based access (Patient/Doctor/Admin)
- Secure session management

---

## 🏗️ System Architecture

### Frontend (Port 4000)

- **Framework**: React 18.2.0 with Vite 5.4.21
- **Styling**: Tailwind CSS 3.3.0
- **Routing**: React Router DOM 6.20.0
- **HTTP Client**: Axios 1.6.0
- **Components**: Custom UI components with responsive design

### Backend API (Port 5000)

- **Runtime**: Node.js 20.20.2
- **Framework**: Express 4.18.2
- **ORM**: Sequelize 6.35.0
- **Database**: MySQL 8.x with MySQL2 3.6.0
- **Security**: Helmet, CORS, input validation
- **Authentication**: JWT ready (currently mock for demo)

### Database Schema (3NF Normalized)

- **Patients**: Personal info, medical history, contacts
- **Doctors**: Profiles, specializations, availability
- **Appointments**: Scheduling with conflict prevention
- **Prescriptions**: Medications, dosages, refills
- **Billing**: Financial tracking, payments, invoices

---

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ and npm
- MySQL 8.x
- Git

### Installation & Setup

1. **Clone Repository**

```bash
git clone <repository-url>
cd "DBMS project"
```

2. **Setup Database**

```bash
# Import schema and sample data
mysql -u root -p hospital_management < hospital_schema.sql
```

3. **Configure Backend**

```bash
cd hospital-api
npm install
# Edit .env file with your database credentials
```

4. **Configure Frontend**

```bash
cd ../hospital-frontend
npm install
```

5. **Start Services**

```bash
# Terminal 1: Start Backend
cd hospital-api
npm start

# Terminal 2: Start Frontend
cd hospital-frontend
npm run dev
```

6. **Access Application**

- **Frontend**: http://localhost:4000
- **API**: http://localhost:5000/api

---

## 📱 Usage Guide

### Demo Login Options

1. **Patient Dashboard**
   - Click "Demo Login" → "Patient"
   - View Rajesh Kumar's medical records
   - See appointment history and prescriptions
   - Check billing information

2. **Doctor Dashboard**
   - Click "Demo Login" → "Doctor"
   - View Dr. Ramesh Gupta's schedule
   - Manage appointments and prescriptions

3. **Admin Dashboard**
   - Click "Demo Login" → "Admin"
   - View hospital statistics
   - Manage patients and doctors
   - Review billing reports

### Sample Data Included

**Patients**: Rajesh Kumar, Priya Sharma, Anil Patel, Meera Singh, Vijay Desai
**Doctors**: Dr. Ramesh Gupta (Cardiology), Dr. Anjali Verma (Internal Medicine), etc.
**Appointments**: 7 sample appointments with various statuses
**Prescriptions**: Active medications with refill tracking
**Billing**: Payment records with different statuses

---

## 📁 Project Structure

```
DBMS project/
├── hospital-frontend/          # React application
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/             # Dashboard pages
│   │   ├── services/          # API service layer
│   │   └── App.jsx            # Main app component
│   ├── package.json
│   └── vite.config.js
│
├── hospital-api/              # Node.js/Express backend
│   ├── controllers/           # Business logic
│   ├── models/               # Sequelize models
│   ├── routes/               # API endpoints
│   ├── middleware/           # Custom middleware
│   ├── config/               # Database configuration
│   ├── app.js                # Express app
│   └── package.json
│
├── hospital_schema.sql        # Database schema & sample data
├── PRACTICAL_QUERIES.sql      # SQL examples & operations
├── SCHEMA_DOCUMENTATION.md    # Database design details
├── SETUP_AND_USAGE_GUIDE.md   # Installation guide
└── README.md                  # This file
```

---

## 🔧 API Endpoints

### Patient Management

- `GET /api/patients/:id/history` - Complete patient history
- `GET /api/patients` - List all patients (paginated)
- `POST /api/patients/register` - Register new patient

### Doctor Management

- `GET /api/doctors` - List doctors with filters
- `GET /api/doctors/availability` - Check availability
- `GET /api/doctors/:id` - Doctor profile

### Appointment Management

- `POST /api/appointments/book` - Book appointment
- `GET /api/appointments/doctor/:id` - Doctor's appointments
- `PUT /api/appointments/:id/cancel` - Cancel appointment

### Health Check

- `GET /api/health` - API status

**Complete API documentation**: See `hospital-api/API_DOCUMENTATION.md`

---

## 🗄️ Database Schema

### Core Tables

1. **Patients** - Personal and medical information
2. **Doctors** - Professional profiles and specializations
3. **Appointments** - Scheduled visits with conflict prevention
4. **Prescriptions** - Medication tracking and refills
5. **Billing** - Financial transactions and payments

### Key Relationships

- Patients ↔ Appointments (Many-to-Many via Doctors)
- Doctors ↔ Appointments (One-to-Many)
- Appointments → Prescriptions (One-to-Many)
- Appointments → Billing (One-to-One)

### Sample Data

- 5 patients with realistic medical histories
- 5 doctors across different specializations
- 7 appointments with various statuses
- Active prescriptions and billing records

---

## 🛠️ Development

### Available Scripts

**Frontend:**

```bash
cd hospital-frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

**Backend:**

```bash
cd hospital-api
npm start        # Start production server
npm run dev      # Start with nodemon
npm run migrate  # Run database migrations
```

### Environment Variables

**Backend (.env):**

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=uasx9799
DB_NAME=hospital_management
PORT=5000
JWT_SECRET=hospital_jwt_secret_key
```

---

## 🔒 Security Features

- **Input Validation**: Express-validator for all endpoints
- **SQL Injection Protection**: Sequelize ORM parameterization
- **CORS**: Configured cross-origin policies
- **Helmet**: Security headers
- **Error Handling**: No sensitive data in error responses
- **JWT Ready**: Authentication infrastructure prepared

---

## 📊 System Requirements

### Minimum

- **Node.js**: 20.0.0+
- **MySQL**: 8.0+
- **RAM**: 4GB
- **Storage**: 500MB

### Recommended

- **Node.js**: 20.20.2
- **MySQL**: 8.0+
- **RAM**: 8GB
- **Storage**: 1GB

---

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use:**

```bash
# Kill process on port 4000/5000
netstat -ano | findstr :4000
taskkill /PID <PID> /F
```

**Database Connection Failed:**

- Verify MySQL is running
- Check credentials in `.env`
- Ensure database exists

**API Not Responding:**

- Confirm backend is running on port 5000
- Check console for error messages
- Verify database connectivity

**Frontend Not Loading:**

- Ensure port 4000 is available
- Check browser console for errors
- Verify API endpoints are accessible

---

## 📈 Performance

- **Database Indexes**: Optimized for common queries
- **Connection Pooling**: Efficient database connections
- **Pagination**: All list endpoints paginated
- **Caching Ready**: Infrastructure for Redis/session caching

---

## 🚀 Deployment

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure production database
- [ ] Set strong JWT secret
- [ ] Enable HTTPS
- [ ] Configure reverse proxy (nginx)
- [ ] Set up monitoring and logging
- [ ] Configure backup procedures

### Docker Support (Optional)

```bash
# Build and run with Docker
docker-compose up --build
```

---

## 📚 Documentation

- **API Documentation**: `hospital-api/API_DOCUMENTATION.md`
- **Database Schema**: `SCHEMA_DOCUMENTATION.md`
- **Setup Guide**: `SETUP_AND_USAGE_GUIDE.md`
- **SQL Queries**: `PRACTICAL_QUERIES.sql`
- **Integration Guide**: `hospital-api/INTEGRATION_GUIDE.md`

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

---

## 📄 License

This project is designed for educational and professional use in hospital management systems.

---

## 📞 Support

For issues or questions:

1. Check the troubleshooting section
2. Review API documentation
3. Check database connectivity
4. Verify environment configuration

---

**Version**: 1.0.0
**Last Updated**: April 14, 2026
**Status**: Production Ready (Demo)
