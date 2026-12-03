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

## Deploying to Render

This repository includes a `render.yaml` Blueprint for the API service.

1. Create a MongoDB database that is reachable from Render (for example, on MongoDB Atlas) and copy its connection string.
2. In Render, choose **New → Blueprint**, connect this GitHub repository, and deploy the Blueprint from the `main` branch.
3. When prompted, set `MONGO_URI` to the MongoDB connection string. Render generates `JWT_SECRET` and sets `JWT_EXPIRE` for the service.
4. After the deploy succeeds, open the service URL. The `/` endpoint should return a message confirming the API is running.

The service uses Render's assigned `PORT`; do not set a fixed port in the Render environment. Keep database credentials and other secrets in Render's environment settings, not in source control.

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
