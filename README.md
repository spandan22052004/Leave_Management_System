# Leave Management System - README

## Overview

This is a MERN stack Leave Management System backend and frontend project to manage employee records and leave requests. The system allows employees to apply for leave, and HR to approve or reject leave requests with proper validations and role-based access control.

***

## Setup Instructions

### Prerequisites

- Node.js (v14+ recommended)
- npm or yarn package manager
- MongoDB (local or MongoDB Atlas cluster)
- Optional: Postman or Hoppscotch for API testing

### Backend Setup

1. **Clone the repository**

   ```bash
   git clone 
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory and add:

   ```
   MONGO_URI=mongodb://localhost:27017/leave_management
   PORT=5000
   ```

   Adjust `MONGO_URI` if you use MongoDB Atlas.

4. **Run the backend server**

   ```bash
   node server.js
   ```

5. **API Endpoints:**

   - `POST /api/employees` - Add new employee
   - `GET /api/employees/:id` - Get employee by ID
   - `POST /api/leaves` - Apply for leave
   - `GET /api/leaves?employeeId=xyz` - Get leaves by employee
   - `PATCH /api/leaves/:leaveId/status` - Approve/reject leave (HR only)
   - `GET /api/employee/:id/leave-balance` - Get the Leave Balance of the Employee


## Assumptions

- Employee emails are unique identifiers.
- Leave balance starts with a default (e.g., 12 days/year) and is managed internally.
- Only users with `hr` role can approve or reject leave requests.
- API authentication is done using JWT tokens (middleware for authenticating and authorizing requests should be implemented).
- Date input validation enforces logical leave periods (no overlapping leaves, start date ≥ joining date).

***

## Potential Improvements

- **Authentication & Authorization**: Implement full JWT-based auth system with role management.
- **Frontend UI**: Build a React-based interface for employees and HR with login, dashboard, and leave management.
- **Notifications**: Add email or in-app notification for leave approval/denial.
- **Leave Types**: Support multiple leave types (sick, casual, vacation) with different balances per employee.
- **Audit Logs**: Track who approved/rejected leaves and when.
- **Pagination & Filtering**: For listing leave requests and employees, add pagination and filtering features.
- **Reporting & Analytics**: Provide reports on leave usage, trends, and employee availability.
- **Deployment**: Add Dockerfiles and automate deployment to cloud platforms.
- **Testing**: Write automated unit and integration tests for backend APIs.
- **Security Enhancements**: Rate-limiting, input sanitization, HTTPS enforcement, and environment-based configurations.

***

## Contact & Support

For issues, suggestions, or contributions, please raise an issue or submit a pull request on GitHub.
