# HireX – AI-Powered Resume Screening & Job Matching System

HireX is an intelligent recruitment support system designed to simplify the initial resume screening and candidate selection process. It allows recruiters to upload resumes, extract candidate information, manage job requirements, and identify suitable candidates through automated resume-to-job matching.

The application combines a **Spring Boot backend, MySQL database, and React-based recruiter dashboard** to provide an integrated recruitment management experience.

## 📌 Project Overview

Recruiters often receive a large number of resumes for a single job opening. Manually reviewing every resume can be time-consuming and makes it difficult to consistently identify candidates who meet the required job criteria.

HireX addresses this challenge by providing a centralized platform that processes resumes, extracts relevant candidate information, compares skills against job requirements, and ranks candidates based on their matching scores.

### Basic Workflow

```text
       Resume Upload (PDF)
               ↓
       PDF Text Extraction
               ↓
     Resume Information Extraction
               ↓
        Candidate Data Storage
               ↓
        Job Requirement Creation
               ↓
       Resume-Job Skill Matching
               ↓
        Matching Percentage
               ↓
        Candidate Ranking
               ↓
        Recruiter Dashboard
```

## 🎯 Project Objectives

1. Automate the initial resume screening process.
2. Extract relevant information from uploaded resumes.
3. Store candidate profiles in a centralized database.
4. Allow recruiters to create and manage job requirements.
5. Compare candidate skills with job-specific requirements.
6. Calculate candidate-job matching percentages.
7. Rank candidates according to their matching scores.
8. Provide an interactive dashboard for recruitment management.

## ✨ Implemented Features

### 1. Resume Management

- Upload candidate resumes in PDF format.
- Extract and store resume information.
- Retrieve uploaded resume records.
- Display candidate information through the dashboard.
- Search resumes using the dashboard search functionality.

### 2. Resume Information Extraction

The system processes uploaded PDF resumes using Apache PDFBox and extracts relevant information.

Supported information includes:

- Candidate name
- Email address
- Technical skills
- Education details
- Project information
- Experience details
- Extracted resume text

### 3. Job Management

- Create new job listings.
- Store job titles and descriptions.
- Define required technical skills.
- Specify required experience.
- Retrieve available job listings.

### 4. Resume-Job Matching

- Compare candidate skills against job requirements.
- Identify matched skills.
- Identify missing skills.
- Calculate matching percentages.
- Generate candidate-job matching results.

The current matching implementation uses skill-based keyword comparison.

### 5. Candidate Ranking

- Rank candidates for a selected job.
- Display candidate matching percentages.
- Identify candidates with stronger skill matches.
- Present ranked candidates through the recruiter dashboard.

### 6. Recruiter Dashboard

The React-based dashboard provides:

- Overview of resume records.
- Job listing management.
- Candidate matching results.
- Candidate ranking information.
- Resume and job search.
- Application and technology details.

## 🛠️ Technology Stack

### Frontend

- **React.js** – User interface development.
- **Vite** – Frontend development and build tool.
- **JavaScript** – Application functionality.
- **CSS** – Responsive styling.
- **Lucide React** – Interface icons.
- **Recharts** – Data visualization library.

### Backend

- **Java** – Backend programming language.
- **Spring Boot** – Backend application framework.
- **Spring Web** – REST API development.
- **Spring Data JPA** – Database operations.
- **Hibernate** – ORM framework.
- **Apache PDFBox** – PDF text extraction.

### Database

- **MySQL** – Relational database management.

### Development and Testing Tools

- IntelliJ IDEA
- Maven
- Postman
- Git
- GitHub
- Node.js and npm

## 🏗️ Project Structure

```text
AI-Resume-Screening-Job-Matching/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── resume-screening/
    ├── pom.xml
    │
    └── src/
        └── main/
            ├── java/
            │   └── com/yuvraj/resume_screening/
            │       ├── ResumeScreeningApplication.java
            │       ├── CorsConfig.java
            │       │
            │       ├── controller/
            │       │   ├── ResumeController.java
            │       │   ├── FileUploadController.java
            │       │   ├── JobController.java
            │       │   └── ResumeJobMatchingController.java
            │       │
            │       ├── dto/
            │       │   └── MatchResult.java
            │       │
            │       ├── entity/
            │       │   ├── Resume.java
            │       │   └── Job.java
            │       │
            │       ├── repository/
            │       │   ├── ResumeRepository.java
            │       │   └── JobRepository.java
            │       │
            │       └── service/
            │           ├── ResumeService.java
            │           ├── ResumeInformationExtractionService.java
            │           └── ResumeJobMatchingService.java
            │
            └── resources/
                └── application.properties
```

## 🔗 Available REST API Endpoints

The backend exposes REST APIs for resume processing, job management, and candidate matching.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload a PDF resume and process its information |
| GET | `/resumes` | Retrieve all resume records |
| GET | `/jobs` | Retrieve all job listings |
| POST | `/jobs` | Create a new job |
| GET | `/matching/{resumeId}/{jobId}` | Match a resume with a specific job |
| GET | `/matching/rank/{jobId}` | Retrieve ranked candidates for a job |

### Resume Upload

```http
POST http://localhost:8080/upload
```

Request format: `multipart/form-data`

| Key | Type |
|---|---|
| file | File (PDF) |

### Create Job

```http
POST http://localhost:8080/jobs
```

Example JSON:

```json
{
  "jobTitle": "Java Backend Developer",
  "requiredSkills": "Java, Spring Boot, MySQL, REST API, Hibernate",
  "experienceRequired": 1.0,
  "jobDescription": "Looking for a Java backend developer with knowledge of Spring Boot and MySQL."
}
```

### Retrieve Ranked Candidates

```http
GET http://localhost:8080/matching/rank/1
```

The job ID identifies the job for which candidates are ranked.

## ⚙️ How the Matching System Works

HireX compares the skills extracted from a candidate's resume with the skills specified in a job listing.

The current matching percentage is calculated using the following formula:

**
