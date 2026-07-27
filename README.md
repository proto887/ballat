Mrkkdown# Task Management System - .NET 8 Clean Architecture & React

A full-stack Web Application built for the technical interview assessment. Designed and implemented following **Clean Architecture**, **Test-Driven Development (TDD)**, **JWT Authentication**, and a responsive **React + TypeScript** frontend.

---

## Executive Summary & User Story

To guide the end-to-end development process, the system was built based on the following informal user story:

> **As a** delivery-focused software engineer,  
> **I want to** have a secure, centralized workspace to create, view, update, and delete my pending tasks,  
> **So that I can** maintain full visibility over my priority deliverables and hit deadlines consistently.

### Key Acceptance Criteria:
* **Authentication:** Users can register and log in securely to acquire a JWT token.
* **Data Isolation:** Authenticated users can only view and manage their own assigned tasks.
* **Task Lifecycle (CRUD):** Complete task management with status transitions (`Pending`, `In Progress`, `Completed`).
* **Domain Validation:** Tasks must have future due dates; invalid submissions are rejected gracefully.
* **User Experience:** Fully responsive SPA running cleanly without browser console warnings or errors.

---

## Technical Architecture

The backend adheres strictly to Clean Architecture principles, ensuring separation of concerns and component independence:


TaskManagement/
├── src/
│   ├── Core/
│   │   ├── TaskManagement.Domain/        # Domain Entities, Enums, Contracts
│   │   └── TaskManagement.Application/   # Use Cases, DTOs, Service Interfaces
│   ├── Infrastructure/
│   │   └── TaskManagement.Infrastructure/# EF Core, Persistence, Repositories, JWT Auth
│   └── Presentation/
│       ├── TaskManagement.API/           # ASP.NET Core Web API, Controllers, Swagger
│       └── task-management-ui/           # Frontend SPA (React + TypeScript + Vite)
└── tests/
    └── TaskManagement.UnitTests/         # Unit Tests (xUnit, Moq, FluentAssertions)

Layer Responsibilities:Domain: Core business models (User, TaskItem) and domain enums (TaskStatus).  
Application: Application logic, DTO definitions (CreateTaskDto, UpdateTaskDto, TaskDto), and repository abstractions (ITaskRepository).  
Infrastructure: EF Core context with In-Memory/SqlServer persistence, BCrypt password hashing, and JWT token generation. 
API: RESTful endpoints with custom JWT Bearer authorization, CORS policies, and Swagger UI.  Frontend: Single Page Application (SPA) utilizing Axios with request interceptors to automatically append JWT tokens.  
Demo Seeded CredentialsFor live evaluation and code review convenience, the application automatically seeds an initial demo user and pre-populated tasks into the database on startup:  Demo Email: demo@user.comDemo Password: Password123!
Application Testing & TDD MethodologyFollowing Test-Driven Development practices, core business logic and application services were built test-first:  Frameworks Used: xUnit, Moq, FluentAssertions.  
Coverage: Unit tests cover application services, validation rules, repository interactions, and user authorization scenarios .To run the test suite:Bashdotnet test
Generative AI Workflow & Critical EvaluationAs required by the evaluation guidelines, Generative AI coding tools were used to accelerate initial scaffolding and critically evaluated prior to production integration
Prompt Used:"Act as a Principal .NET Engineer. Scaffold an ASP.NET Core 8 Web API endpoint for Task CRUD strictly following Clean Architecture and DDD principles. Include DTO validation (DueDate in future) and map domain entities using DTOs.
Critical Analysis & Refactoring Applied:Architectural Decoupling: The initial output injected EF Core's DbContext directly into the controller . I refactored the design to inject an ITaskService abstraction, preserving Clean Architecture .Security Hardening: The generated code accepted raw entities and trusted the client-supplied UserId. I introduced dedicated DTOs (CreateTaskDto) and enforced resolving UserId exclusively from validated JWT Claims in the controller .Edge Case Handling: The AI overlooked validation for past due dates. Unit tests were added to catch this condition, enforcing domain rules before database persistence .

Setup & Execution GuidePrerequisites.NET 8.0 SDKNode.js (v18+) & npm
1. Run the Backend Web APIBash# From the repository root
cd src/Presentation/TaskManagement.API
dotnet run
2. Run the Unit TestsBash# From the repository root
dotnet test
3. Run the Frontend (React Client)Bash# From the repository root
cd src/Presentation/task-management-ui
npm install
npm run dev
Frontend Web Application: http://localhost:5173

1. License & SubmissionsDeveloped specifically for technical evaluation . All rights reserved.