# Hospital Patient Management System

This is a basic backend project for keeping track of hospital patients and their admissions. It uses Node.js, Express, and MongoDB. There is no frontend.

## Getting started

You will need Node.js and MongoDB installed. Start MongoDB, open this project folder in a terminal, and run:

```bash
npm install
npm run dev
```

The server runs at `http://localhost:5000`.

The project reads its settings from a `.env` file. Add your MongoDB connection string and a secret for signing login tokens:

```env
MONGO_URI=mongodb://127.0.0.1:27017/hospital_management
JWT_SECRET=your-private-secret
JWT_EXPIRE=1d
PORT=5000
```

There is an `.env.example` file you can refer to. If you already have a `.env` file, keep your current database settings and update it rather than replacing it.

## Using the API

Create an account at `POST /api/auth/register`, or log in at `POST /api/auth/login`. Both endpoints return a token. Include it when using the patient and admission endpoints:

```text
Authorization: Bearer YOUR_TOKEN
```

### Patients

| Method | URL | Purpose |
| --- | --- | --- |
| `POST` | `/api/patients` | Add a patient |
| `GET` | `/api/patients` | View all patients |
| `GET` | `/api/patients/:id` | View one patient |
| `PUT` | `/api/patients/:id` | Update a patient |
| `DELETE` | `/api/patients/:id` | Remove a patient |

When adding a patient, send details like these:

```json
{
  "fullName": "Asha Patel",
  "age": 35,
  "gender": "Female",
  "phone": "9876543210",
  "address": "Pune",
  "medicalCondition": "Fever"
}
```

### Admissions

| Method | URL | Purpose |
| --- | --- | --- |
| `POST` | `/api/admissions` | Admit a patient |
| `GET` | `/api/admissions` | View admissions |
| `PATCH` | `/api/admissions/:id/doctor` | Assign a doctor |
| `PATCH` | `/api/admissions/:id/discharge` | Discharge a patient |

To create an admission, use the patient's ID and a reason:

```json
{
  "patientId": "ID_FROM_THE_PATIENT_RESPONSE",
  "reason": "Observation",
  "assignedDoctor": "Dr. Mehta"
}
```
