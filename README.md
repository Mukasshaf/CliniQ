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
   docker compose up --build -d
   ```
3. Docker will automatically spin up the MySQL database (and initialize all tables using `init.sql`), build the backend, and serve the frontend via Nginx.
   - **Frontend UI**: Accessible at `http://localhost`
   - **Backend API**: Available through the frontend at `http://localhost/api`

   If this is the first run, create a root `.env` file first using `.env.example`:
   ```env
   MYSQL_ROOT_PASSWORD=replace-with-a-demo-database-password
   JWT_SECRET=replace-with-a-long-random-demo-secret
   ```

   To stop the application without deleting database data:
   ```bash
   docker compose down
   ```

   To reset the demo database completely:
   ```bash
   docker compose down -v
   docker compose up --build -d
   ```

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
   DB_NAME=cliniq_db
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
This project is licensed under the MIT License.
