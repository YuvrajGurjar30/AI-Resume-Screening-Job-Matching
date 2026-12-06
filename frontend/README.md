# HireX – AI-Powered Resume Screening & Job Matching System

HireX is an AI-based resume screening and job matching application designed to simplify the recruitment process. It helps recruiters upload candidate resumes, extract important information, manage job requirements, and identify suitable candidates based on skill matching.

## Features

- **Resume Upload:** Upload candidate resumes in PDF format.
- **Resume Information Extraction:** Extract candidate names, email addresses, skills, education, projects, and experience details.
- **Job Management:** Create and manage job requirements.
- **Resume Matching:** Compare candidate skills with job requirements.
- **Candidate Ranking:** Rank candidates according to their matching percentage.
- **Dashboard:** View resume records, job listings, and candidate matching results.
- **Search:** Search for candidates and job listings.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Lucide React Icons
- Recharts

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Apache PDFBox

### Database
- MySQL

## Project Structure

```text
HireX/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── resume-screening/
    └── src/
        └── main/
            └── java/
```

## Prerequisites

Make sure the following are installed:

- Java JDK
- Node.js and npm
- MySQL Server
- IntelliJ IDEA

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YuvrajGurjar30/AI-Resume-Screening-Job-Matching.git
```

### 2. Start the Backend

Open the `resume-screening` project in IntelliJ IDEA.

Configure your MySQL database and application properties, then run the Spring Boot application.

Backend URL:

```text
http://localhost:8080
```

### 3. Start the Frontend

Open a terminal inside the `frontend` directory and execute:

```bash
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload a resume |
| GET | `/resumes` | Retrieve all resumes |
| GET | `/jobs` | Retrieve all jobs |
| POST | `/jobs` | Create a job |
| GET | `/matching/{resumeId}/{jobId}` | Match a resume with a job |
| GET | `/matching/rank/{jobId}` | Rank candidates for a job |

## Working

1. Recruiters upload candidate resumes in PDF format.
2. The backend extracts relevant candidate information.
3. Recruiters create job listings with required skills and experience.
4. HireX compares extracted resume skills with job requirements.
5. The system calculates matching percentages and ranks candidates.
6. Recruiters can view candidate matching results through the dashboard.

## Future Enhancements

- Advanced NLP-based resume analysis.
- Semantic skill matching.
- Resume download and management.
- Authentication and role-based access control.
- Advanced analytics and reporting.

## Author

**Yuvraj Singh**

B.Tech – Computer Science and Engineering  
GLA University, Mathura

GitHub: [YuvrajGurjar30](https://github.com/YuvrajGurjar30)

---

**HireX – Making Recruitment Smarter.**
