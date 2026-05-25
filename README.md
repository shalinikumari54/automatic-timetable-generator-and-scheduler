# Stack_Hack - Automatic Timetable Generation System

An intelligent, full-stack web application that automatically generates clash-free class schedules for educational institutions using advanced constraint programming and optimization algorithms.

##  Overview

Stack_Hack solves the complex problem of creating optimal timetables while considering multiple constraints including:
- No faculty clashes (teacher cannot teach two classes simultaneously)
- No section clashes (students cannot attend two classes at the same time)
- No room conflicts (classroom cannot be booked by two classes simultaneously)
- Fair faculty workload distribution (limit first-period assignments)
- Consistent room allocation within class blocks
- Proper handling of multi-period labs with break periods

##  Key Features

### Core Timetable Generation
- **Automatic Schedule Generation**: Uses Google OR-Tools constraint satisfaction solver to generate optimal, conflict-free timetables
- **Advanced Constraints**: 
  - Room stickiness (sections use one consistent room within each block between breaks)
  - P1 fairness constraint (max 3 first-period assignments per faculty per week)
  - Multi-period lab support with automatic break handling
  - Pre-solver feasibility checks with diagnostic reporting
- **Real-time Processing**: Fast generation of complex schedules

### User Management & Access Control
- **Role-based Access**: Admin, Faculty, and Student interfaces
- **Authentication**: Secure JWT-based authentication with email verification
- **Password Management**: Secure password reset and recovery

### Admin Dashboard
- CSV data import and validation
- Timetable generation and management
- Faculty availability and unavailability scheduling
- Room and resource management
- Student and faculty management
- Timetable editor and preview
- Analytics and activity tracking

### Faculty Portal
- View personal teaching schedule
- Mark unavailable time periods
- Receive notifications about schedule changes
- Download personal timetable

### Student Portal
- View personal class schedule
- Download timetable in CSV format
- Real-time notifications when timetables are published
- Access to latest schedule updates

### Real-time Notifications
- Socket.IO-based instant updates
- Email notifications for important schedule changes
- Activity logging and audit trails

##  Project Architecture

### System Components

```
┌─────────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + Vite)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ Admin Panel  │  │ Faculty      │  │ Student Timetable    │   │
│  │ - CSV Upload │  │ Portal       │  │ - View Schedule      │   │
│  │ - Generate   │  │ - Schedule   │  │ - Download CSV       │   │
│  │ - Publish    │  │ - Mark Hours │  │ - Notifications      │   │
│  └──────────────┘  └──────────────┘  └──────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓ REST API + Socket.IO
┌─────────────────────────────────────────────────────────────────┐
│        BACKEND (Express.js + MongoDB + Socket.IO)               │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ API Routes: auth, admin, faculty, student, scheduler      │ │
│  │ Services: CSV validation, Python scheduler integration     │ │
│  │ Database: User data, timetables, notifications             │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↓ HTTP/REST
┌─────────────────────────────────────────────────────────────────┐
│    PYTHON SOLVER (OR-Tools CP-SAT Constraint Solver)            │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Input: CSVs (day_worksheet, faculty, courses, sections)   │ │
│  │ Process: Constraint satisfaction with hard/soft rules     │ │
│  │ Output: Clash-free timetable with room allocation         │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Project Structure

```
Stack_Hack/
├── backend/                          # Node.js/Express REST API
│   ├── src/
│   │   ├── server.js                # Main server entry point
│   │   ├── controllers/             # Request handlers
│   │   ├── middleware/              # Authentication & validation
│   │   ├── models/                  # MongoDB schemas
│   │   ├── routes/                  # API endpoints
│   │   ├── services/                # Business logic
│   │   └── utils/                   # Helper functions
│   ├── package.json                 # Dependencies
│   └── env.sample                   # Environment variables template
│
├── frontend/                         # React + Vite application
│   ├── src/
│   │   ├── App.jsx                  # Main React component
│   │   ├── components/              # Reusable UI components
│   │   ├── pages/                   # Page components (Admin, Faculty, Student)
│   │   ├── styles/                  # CSS files
│   │   ├── utils/                   # Helper functions
│   │   └── main.jsx                 # Entry point
│   ├── package.json                 # Dependencies
│   ├── vite.config.js               # Vite configuration
│   └── index.html                   # HTML template
│
├── timetable generator/              # Original Python solver
│   ├── src/
│   │   ├── main.py                  # Main solver script
│   │   ├── timetable_solver.py      # OR-Tools constraint solver
│   │   ├── loader.py                # CSV input loader
│   │   ├── models.py                # Data models
│   │   ├── exporter.py              # CSV output exporter
│   │   └── feasibility.py           # Feasibility checker
│   ├── requirements.txt              # Python dependencies
│   └── TT_Flexinput/                # Sample input CSVs
│
├── timetable generatorv2/            # Enhanced Python solver (RECOMMENDED)
│   ├── src/
│   │   ├── main.py                  # Main solver script
│   │   ├── timetable_solver.py      # Advanced OR-Tools solver
│   │   ├── models.py                # Enhanced data models
│   │   ├── feasibility.py           # Pre-solver diagnostics
│   │   ├── app_fastapi.py           # FastAPI integration
│   │   ├── app_streamlit.py         # Streamlit web UI
│   │   └── exporter.py              # CSV output exporter
│   ├── requirements.txt              # Python dependencies
│   ├── TT_Flexinput/                # Sample input CSVs
│   └── TT_Flexinput_output/         # Generated output CSVs
│
└── README.md                         # This file
```

##  Technology Stack

### Backend
- **Runtime**: Node.js 5.x
- **Framework**: Express.js 5.x
- **Database**: MongoDB 8.x with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken 9.x), bcrypt (6.x)
- **Real-time**: Socket.IO 4.7.5
- **Email**: Nodemailer
- **Validation**: Joi, express-validator

### Frontend
- **Framework**: React 19.x
- **Build Tool**: Vite 7.x
- **Routing**: React Router 7.x
- **HTTP Client**: Axios
- **Real-time**: Socket.IO client
- **CSV Parsing**: PapaParse
- **Code Quality**: ESLint
- **UI Components**: Custom React components

### Python Solver
- **Language**: Python 3.x
- **Constraint Solver**: Google OR-Tools 9.10
- **Data Processing**: Pandas 2.2
- **Validation**: Pydantic 2.9
- **Web Frameworks**: FastAPI, Streamlit 1.39
- **Utilities**: NumPy, requests

##  Required CSV Input Files

To generate a timetable, you need to prepare the following CSV files:

1. **day_worksheet.csv** - Week structure and periods
   - Defines days of the week, periods per day, and break times

2. **sections.csv** - Student groups
   - Section names, sizes, and identifiers

3. **faculty.csv** - Instructor list
   - Faculty names, IDs, and other details

4. **courses.csv** - Course catalog
   - Course codes, names, lecture hours, lab hours, course types

5. **section_course_requirements.csv** - Section-specific course configurations
   - Per-section overrides for course requirements

6. **faculty_courses.csv** - Faculty assignments
   - Which faculty teaches which course to which section

7. **rooms.csv** - Classroom information
   - Room numbers, capacity, room type (lecture/lab)

Sample CSVs are provided in `timetable generatorv2/TT_Flexinput/`

##  Generated Output Files

The solver generates the following output files:

- **master_timetable.csv** - Complete institution timetable
- **sections/section_<id>.csv** - Per-section schedules
- **faculty/faculty_<id>.csv** - Per-faculty schedules

##  Getting Started

### Prerequisites
- Node.js 5.x or higher
- Python 3.8 or higher
- MongoDB instance running
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp env.sample .env
   ```

4. Configure `.env` with your MongoDB connection string and other settings

5. Start the backend server:
   ```bash
   npm start
   ```

The backend will be available at `http://localhost:5000` (or configured port)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173` (Vite default)

### Python Solver Setup

1. Navigate to the solver directory:
   ```bash
   cd "timetable generatorv2"
   ```

2. Create a Python virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - On Windows: `venv\Scripts\activate`
   - On Linux/Mac: `source venv/bin/activate`

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Run the solver:
   ```bash
   python src/main.py
   ```

##  Usage

### Admin Workflow

1. **Upload Data**: Login as admin and upload the required CSV files
2. **Generate Timetable**: Click "Generate Timetable" to start the solver
3. **Preview**: Review the generated schedule for accuracy
4. **Publish**: Publish the timetable to make it visible to students and faculty
5. **Manage**: Edit individual entries if needed, manage faculty/room availability

### Faculty Workflow

1. **Login**: Access faculty portal with credentials
2. **View Schedule**: See personal teaching schedule
3. **Mark Unavailability**: Specify dates/times when not available
4. **Receive Updates**: Get real-time notifications when schedules change

### Student Workflow

1. **Login**: Access student portal
2. **View Timetable**: See personal class schedule
3. **Download**: Export timetable as CSV
4. **Notifications**: Receive alerts about schedule updates

##  API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/verify-email` - Verify email address

### Admin Routes
- `POST /api/admin/upload-csv` - Upload CSV files
- `POST /api/admin/generate-timetable` - Generate schedule
- `GET /api/admin/timetables` - List timetables
- `PUT /api/admin/timetables/:id` - Update timetable
- `POST /api/admin/publish-timetable/:id` - Publish timetable

### Faculty Routes
- `GET /api/faculty/schedule` - Get personal schedule
- `POST /api/faculty/unavailability` - Mark unavailable times
- `GET /api/faculty/notifications` - Get notifications

### Student Routes
- `GET /api/student/timetable` - Get personal timetable
- `GET /api/student/notifications` - Get notifications
- `POST /api/student/download-timetable` - Download as CSV

### Scheduler Routes
- `POST /api/scheduler/generate` - Trigger schedule generation

##  Constraint Details (Python Solver v2)

### Hard Constraints (Must be satisfied)
- No faculty can teach two courses simultaneously
- No section can attend two courses at the same time
- No classroom can be booked by two courses simultaneously
- All courses must be scheduled according to their requirements

### Advanced Features
- **Room Stickiness**: Sections use the same room for all classes within each block between breaks
- **P1 Fairness**: Each faculty has a maximum of 3 first-period (morning) assignments per week
- **Natural Day Ordering**: Timetables display Monday through Saturday (not alphabetical)
- **Lab Support**: Multi-period labs are scheduled in consecutive slots with break handling
- **Feasibility Checks**: Pre-solver diagnostics identify impossible configurations




