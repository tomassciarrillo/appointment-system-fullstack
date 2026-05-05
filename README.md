# Appointment System

This is a fullstack appointment management system built with Java (Spring Boot) and React.

The application allows users to create, view and manage appointments, with business rules enforced on the backend (such as avoiding overlapping appointments or scheduling outside working hours).

---

## Features

- Create appointments
- View all appointments
- Filter appointments by date or client
- Check available time slots for a specific day
- Prevent double booking
- Prevent appointments in the past
- Cancel appointments
- View appointment details

---

## Tech Stack

### Backend
- Java
- Spring Boot
- JPA / Hibernate
- H2 Database
- Maven

### Frontend
- React
- Fetch API
- React Router

---

## How to Run

### Backend

1. Navigate to the backend folder
2. Run the application:


```bash
mvn spring-boot:run


Backend runs on:
http://localhost:8080

Frontend
Navigate to the frontend folder
Install dependencies and start:
npm install
npm run dev

Frontend runs on:
http://localhost:5173

Main Endpoints
Appointments
GET /appointments → list all appointments
GET /appointments?date=YYYY-MM-DD → filter by date
GET /appointments?clientId=1 → filter by client
GET /appointments/{id} → get appointment details
POST /appointments → create appointment
DELETE /appointments/{id} → cancel appointment


Availability
GET /appointments/available?date=YYYY-MM-DD


Notes
Appointments are limited to working hours (09:00 - 18:00)
Overlapping appointments are not allowed
Past appointments cannot be created or cancelled