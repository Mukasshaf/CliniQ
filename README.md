# CliniQ - Clinic Management System

CliniQ is a comprehensive, full-stack clinic management system designed to streamline healthcare facility operations. It provides a robust set of tools for managing patients, scheduling appointments, handling invoices, and maintaining medical records securely across multiple role-based dashboards.

## Features

### Authentication & Authorization
- Secure JWT-based login system with `bcrypt` password hashing.
- Strict **Role-Based Access Control (RBAC)** across the frontend and backend.
- Isolated dashboards and API routes for **Admins**, **Doctors**, **Receptionists**, and **Patients**.

### Doctor Portal
- **Personalized Dashboard**: Doctors can view their daily and weekly appointment schedules.
- **Appointment Management**: Mark appointments as 'Completed', 'Cancelled', or 'No-show'.
- **Time-Off Management**: Doctors can seamlessly add time-offs (vacations, unavailability). The system automatically synchronizes this with the booking portal to prevent any scheduling conflicts.
- **Patient Access**: Securely view records of assigned patients.

### Patient Portal
- **Clean UI**: A modernized, responsive, and intuitive interface.
- **Smart Appointment Booking**: Patients can select departments, choose a specific doctor, and book available time slots dynamically filtered against the doctor's existing appointments and time-offs.
- **Appointment History**: Track past and upcoming medical appointments.

### Receptionist & Admin Portal
- **Global Clinic View**: Overview of all appointments across all doctors and departments.
- **Billing & Invoicing**: Track unbilled appointments, generate patient invoices, and manage payment statuses (Pending, Paid, Cancelled).
- **Patient & Schedule Management**: Full control to update or reschedule appointments clinic-wide.

## Tech Stack

### Frontend (`/clinic-frontend`)
- **Framework**: [React](https://reactjs.org/) (v18)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) / shadcn/ui
- **State & Data Fetching**: [TanStack React Query](https://tanstack.com/query/latest)
- **Routing**: [React Router](https://reactrouter.com/)

### Backend (`/clinic-backend`)
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database Driver**: `mysql2` (Using connection pools and async/await)
- **Authentication**: JWT (`jsonwebtoken`) & `bcrypt`
- **Other Tools**: `cors`, `dotenv`, `morgan`

### Database
- **RDBMS**: MySQL
- **Architecture**: Fully relational schema with triggers and constraints for data integrity.
- **Design Tools**: MySQL Workbench (Schemas available in `/database-design`)

## Project Structure

```text
CliniQ/
├── clinic-frontend/       # React/Vite frontend application
├── clinic-backend/        # Node.js/Express backend API
└── database-design/       # MySQL Workbench models and database schemas
```

## Installation Guide 

### Method A: Using Docker (Recommended)
The easiest way to get the entire full-stack application running is via Docker.
1. Make sure Docker is installed and running on your machine.
2. In the root directory of the project, run:
   ```bash
   docker-compose up --build -d
   ```
3. That's it! Docker will automatically spin up the MySQL database (and initialize all tables using `init.sql`), build the backend, and serve the frontend via Nginx.
   - **Frontend UI**: Accessible at `http://localhost:8080`
   - **Backend API**: Accessible at `http://localhost:3000`

---

### Method B: Manual Local Setup

#### 1. Database Setup
1. Open MySQL Workbench.
2. Execute the provided database dump or SQL scripts in the `database-design` folder to create the `clinic_management` database and required tables.

#### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd clinic-backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on your local database credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=clinic_management
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend should now be running on `http://localhost:3000`.*

#### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd clinic-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file to point to the backend API URL:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The application will be accessible at `http://localhost:5173`.*

## Contributing
Contributions, issues, and feature requests are welcome!

## License
This project is licensed under the ISC License.
