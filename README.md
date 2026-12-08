# MediSlot — Clinic Appointment Booking System

A full-stack clinic appointment management platform that enables patients to book, track and cancel appointments while allowing doctors to manage availability and patient visit progression.

## Examination Details

| Field | Details |
|---|---|
| Student | Harshil Kalsariya |
| Roll Number | 24CE049 |
| Batch | C1 |
| Subject | ITUE301 — Advanced Web Development Frameworks |
| University | CHARUSAT |
| Institute | CSPIT |
| Examination Set | B |
| Examination Date | 8 December 2026 |

## Problem Statement

Traditional clinic appointment management through phone calls and manual registers can lead to duplicate bookings, limited appointment visibility and inefficient handling of patient visits.

MediSlot addresses these problems through a centralized appointment booking platform with secure authentication, role-based access, server-side booking validation, caching and asynchronous reminder processing.

## Key Features

### Patient Portal

- Secure patient registration and login.
- Browse doctors, specializations and consultation fees.
- View doctor availability.
- Book in-person or video consultations.
- Real-time payable fee calculation.
- View personal appointments.
- Combined status and visit-type filters.
- Cancel booked appointments.
- Responsive appointment dashboard.

### Doctor Portal

- Role-protected doctor dashboard.
- Manage doctor availability.
- View appointments.
- Update appointment status through valid transitions.
- Lazy-loaded doctor panel.

### Backend Features

- RESTful API architecture.
- JWT authentication with one-hour expiry.
- bcrypt password hashing.
- Role-based authorization.
- Mongoose schema validation.
- Duplicate appointment prevention.
- Server-side fee calculation.
- In-memory caching with cache invalidation.
- Event-driven asynchronous reminder simulation.
- Structured error handling and request logging.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Routing | React Router DOM |
| State Management | React Context API, useState |
| API Integration | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token, bcrypt |
| Caching | node-cache |
| Background Processing | Node.js EventEmitter |
| API Testing | Postman |
| Version Control | Git, GitHub |

## System Architecture

The application follows a client-server architecture.

    React Frontend
          |
          | REST API / JSON / JWT
          v
    Express Backend
          |
          v
    Middleware Pipeline
          |
          +---- In-memory Cache
          |
          +---- Appointment EventEmitter
          |           |
          |           v
          |     Reminder Listener
          |
          v
    Mongoose ODM
          |
          v
    MongoDB Database

The frontend manages user interactions and presentation. The backend handles authentication, authorization, validation, business logic and database operations.

## Project Structure

    MediSlot/
    ├── frontend/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── pages/
    │   │   ├── AuthContext.jsx
    │   │   ├── api.js
    │   │   └── main.jsx
    │   ├── .env.example
    │   └── package.json
    ├── backend/
    │   ├── models/
    │   ├── middleware/
    │   ├── events/
    │   ├── listeners/
    │   ├── seed.js
    │   ├── server.js
    │   ├── .env.example
    │   └── package.json
    ├── docs/
    ├── .gitignore
    └── README.md

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- Git
- Postman (for API testing)

### Clone the Repository

```bash
git clone https://github.com/harshil6-lab/itue301-exam-24CE049-C1.git
cd itue301-exam-24CE049-C1/MediSlot
```

### Backend Setup

Open a PowerShell terminal:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Configure the backend environment variables:

```env
MONGO_URI=mongodb://127.0.0.1:27017/medislot
JWT_SECRET=your-private-random-secret
PORT=5000
CLIENT_ORIGIN=http://localhost:5173,http://localhost:4173
SEED_DOCTOR_PASSWORD=your-private-doctor-password
```

Ensure that the MongoDB service is running.

Seed the database:

```bash
npm run seed
```

Start the backend:

```bash
npm start
```

Backend URL: http://localhost:5000

API Base URL: http://localhost:5000/api/v1

Health Check: http://localhost:5000/health

### Frontend Setup

Open another terminal from the MediSlot directory:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
```

Configure the frontend environment variable:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the development server:

```bash
npm run dev
```

Frontend URL: http://localhost:5173

### Production Build

```bash
npm run build
npm run preview
```

Production Preview URL: http://localhost:4173

## Authentication and User Roles

| Role | Permissions |
|---|---|
| Patient | Book, view and cancel own appointments |
| Doctor | Manage availability and appointment status |
| Admin | Supported by the user schema |

Patients can register directly through the application.

The seed script creates a doctor login account using the email `doctor@medislot.example` and the password configured in `SEED_DOCTOR_PASSWORD`.

Public registration always assigns the patient role, regardless of any role supplied by the client.

## Frontend Routes

| Route | Component | Access |
|---|---|---|
| / | LoginPage | Public |
| /book | BookAppointmentPage | Authenticated |
| /my-appointments | MyAppointmentsPage | Authenticated |
| /doctor | DoctorPanel | Doctor only |

The DoctorPanel is loaded using React.lazy and Suspense.

## REST API Endpoints

All application endpoints use the `/api/v1` prefix.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /auth/register | Public | Register patient |
| POST | /auth/login | Public | Authenticate user |
| GET | /doctors | Public | Retrieve doctor list |
| PATCH | /doctors/:id | Doctor | Toggle availability |
| POST | /appointments | Patient | Book appointment |
| GET | /appointments/my | Patient | Retrieve own appointments |
| PATCH | /appointments/:id/cancel | Owner | Cancel booked appointment |
| PATCH | /appointments/:id/status | Doctor | Update appointment status |
| GET | /appointments | Doctor | Retrieve appointments |

Protected requests require:

```http
Authorization: Bearer <JWT_TOKEN>
```

## Richardson Maturity Model

The API implements Richardson Maturity Model Level 2.

It uses distinct resource-oriented URLs, appropriate HTTP methods and meaningful HTTP status codes. Hypermedia-driven navigation required for Level 3 is not implemented.

## Middleware Pipeline

| Middleware | Responsibility |
|---|---|
| requestLogger | Logs HTTP method, path, final status and response time |
| authGuard | Verifies JWT and attaches authenticated user information |
| authorize | Enforces role-based access |
| validateAppointment | Validates booking input before database operations |
| notFound | Handles unknown endpoints |
| errorHandler | Returns structured and meaningful error responses |

## Database Schema

MongoDB uses three collections with Mongoose schemas and automatic timestamps.

### User

| Field | Description |
|---|---|
| name | Required user name |
| email | Required, unique and lowercase |
| password | Hashed password, excluded from normal queries |
| phone | Ten-digit phone number |
| role | patient, doctor or admin |

### Doctor

| Field | Description |
|---|---|
| name | Required doctor name |
| specialization | Required specialization |
| consultationFee | Fee between INR 100 and INR 5000 |
| isAvailable | Boolean availability status |

### Appointment

| Field | Description |
|---|---|
| appointmentNo | Unique appointment identifier |
| patientId | Reference to User |
| doctorId | Reference to Doctor |
| date | Appointment date |
| timeSlot | Selected appointment slot |
| visitType | in-person or video |
| fee | Server-calculated consultation fee |
| status | Current appointment status |

### Database Indexes

- Compound index on doctorId, date and timeSlot.
- Compound index on patientId and date for appointment retrieval.
- Partial unique index for non-cancelled appointment slots to protect against concurrent duplicate bookings.

## Business Rules

### Consultation Fee

- In-person consultation: 100% of the doctor's consultation fee.
- Video consultation: 80% of the doctor's consultation fee, rounded to the nearest rupee.

The frontend displays the derived payable fee, while the backend independently calculates the authoritative fee.

### Available Time Slots

09:00, 09:30, 10:00, 10:30, 11:00, 11:30, 12:00 and 12:30.

### Appointment Status Lifecycle

    Booked
      |
      v
    Checked-in
      |
      v
    In-consultation
      |
      v
    Completed

A booked appointment may also transition to Cancelled.

Backward transitions and skipped stages are rejected. Cancelled slots become available for future bookings.

### Double-Booking Prevention

The backend checks for existing non-cancelled appointments with the same doctor, date and time slot.

Conflicting bookings return HTTP 409. The database-level partial unique index additionally protects against concurrent booking attempts.

## Lazy Loading and Bundle Performance

The DoctorPanel is separated from the main application bundle using React.lazy and Suspense.

Production build measurements:

| Build | Main JS raw size | Main JS gzip size | DoctorPanel chunk raw size | DoctorPanel chunk gzip size |
|---|---|---:|---:|---|---:|
| Eager baseline | 352.13 kB | 113.38 kB | Included in main bundle (no separate chunk) | — |
| Lazy final | 351.52 kB | 113.57 kB | 2.19 kB | 0.95 kB |

Additional production build results:

| Metric | Value |
|---|---:|
| Main JS compressed size (gzip) | 113.57 kB |
| DoctorPanel compressed size (gzip) | 0.95 kB |
| CSS bundle size | 15.47 kB |
| Production build duration | 2.77 seconds |

The production build confirms that DoctorPanel is generated as a separate JavaScript chunk. This allows the browser to defer loading doctor-specific code until required.

A quantitative before-and-after reduction requires the eager-loading baseline measurement.

## Cache Performance Analysis

Endpoint: `GET /api/v1/doctors`

Caching library: node-cache

Cache TTL: 60 seconds

Cache key: `doctors:all`

### Cache Response Headers

- X-Cache: MISS — Data retrieved from MongoDB and stored in cache.
- X-Cache: HIT — Data served directly from memory.

Doctor availability updates invalidate the cached doctor list.

### Actual Postman Measurements

| Trial | Cache MISS (ms) | Cache HIT (ms) |
|---|---:|---:|
| 1 | 43 | 3 |
| 2 | 34 | 2 |
| 3 | 45 | 1 |
| **Average** | **40.67** | **2.00** |

### Performance Interpretation

In the local Postman tests, caching reduced average response latency by 95.08%, from 40.67 ms to 2 ms, by avoiding repeated MongoDB queries.

The measured average response-time improvement was approximately 20.33 times.

## Event-Driven Asynchronous Processing

MediSlot uses a custom class extending Node.js EventEmitter.

When an appointment is successfully saved, the backend emits an `appointment-booked` event containing appointment details.

A separate reminder listener simulates SMS reminder processing using a two-second asynchronous delay.

### Observed Execution Evidence

- Reminder started at 08:54:37.511 UTC.
- Appointment creation returned HTTP 201 in 20 ms.
- Reminder completed at 08:54:39.522 UTC.

The requestLogger output appears before reminder completion, demonstrating that the API response does not wait for background processing.

The reminder is simulated; no real SMS is sent.

## Scaling Analysis

When three backend instances operate behind a load balancer, each instance has an independent node-cache, causing inconsistent cached data; a shared Redis cache with coordinated invalidation would solve this.

In-process EventEmitter events are not durable and may be lost during instance failure; a persistent message queue with independent workers is preferable.

A database lookup followed by insertion alone can cause concurrent slot-booking races; the partial unique MongoDB index enforces atomic slot uniqueness.

Shared database, cache and queue infrastructure, together with JWT-based authentication, enables stateless backend instances and horizontal scaling.

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful operation |
| 201 | Resource created |
| 400 | Invalid input or business rule violation |
| 401 | Missing, invalid or expired authentication |
| 403 | Forbidden operation |
| 404 | Resource not found |
| 409 | Resource conflict |
| 500 | Internal server error |

## Testing and Evidence

The application was tested locally using the frontend interface, Postman and MongoDB Compass.

| Test | Result |
|---|---|
| Patient registration and login | Passed in local functional testing |
| Doctor login | Passed in local functional testing |
| Appointment creation | HTTP 201 observed |
| Duplicate booking prevention | Reported passed in functional testing |
| Authorization rejection | HTTP 403 observed |
| Duplicate email registration | HTTP 409 observed |
| Appointment filtering | Passed in local functional testing |
| Appointment cancellation | Passed in local functional testing |
| Doctor status progression | Passed in local functional testing |
| Database persistence | Verified through MongoDB Compass |
| Separate DoctorPanel chunk | Verified through production build |
| Cache HIT and MISS | Verified through Postman |
| Asynchronous reminder | Verified through backend logs |

The supplied authorization screenshot demonstrates HTTP 403, not the separate double-booking HTTP 409 response.

## Examination Task Mapping

| Task | Implementation |
|---|---|
| Task 1 | Component architecture, routing, AuthContext and controlled booking form |
| Task 2 | API consumption, filtering, loading states and lazy loading |
| Task 3 | REST APIs, JWT authentication and middleware pipeline |
| Task 4 | Mongoose schemas, indexes, validation and booking business rules |
| Task 5 | In-memory caching, asynchronous reminders and scaling analysis |

## Deployment Configuration

The application supports deployment using:

- Vercel for the React frontend.
- Render for the Express backend.
- MongoDB Atlas for cloud database storage.

Configure production API URLs, database connection strings, JWT secrets and allowed frontend origins using environment variables.

Deployment configuration is separate from local examination testing. A live deployment URL will be added after successful verification.

## Security Practices

- Passwords hashed using bcrypt.
- JWT-based authentication.
- Role-based authorization.
- Server-side input validation.
- Environment-based secrets.
- Password hashes excluded from API responses.
- Structured error handling.
- Ownership verification for appointment cancellation.
- Database-level protection against duplicate active bookings.

Real environment files and credentials must never be committed to the repository.

## Repository

https://github.com/harshil6-lab/itue301-exam-24CE049-C1

## Author

Harshil Kalsariya

Roll Number: 24CE049

Computer Engineering — CSPIT, CHARUSAT

Developed for the ITUE301 Advanced Web Development Frameworks Practical Examination, Set B.