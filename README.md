# UNIVERSITY-MANAGEMENT-SYSTEM

│
├── Frontend (UI)
│   ├── Login Page
│   ├── Admin Panel
│   ├── Faculty Panel
│   └── Student Panel
│
├── Backend (Authentication + Business Logic)
│
└── Database (Relational DB containing all records)
THE ADMIN PANEL 
flowchart TD
A[Admin Login Page] --> B{Verify Credentials}
B -->|Valid| C[Admin Dashboard]
B -->|Invalid| A

C --> D[manage students]
C --> E[manage faculty]
C --> F[Logout]

D --> D1[Add New User]
D --> D2[Edit User Details]
D --> D3[Delete User]
D --> C

E --> E1[Add/Update Courses]
E --> E2[Assign Faculty]
E --> C

D --> C
G --> C

F --> A
THE FACULTY PANEL
flowchart TD
A[Faculty Login Page] --> B{Verify Credentials}
B -->|Valid| C[Faculty Dashboard]
B -->|Invalid| A

C --> D[View Assigned Courses]
C --> E[Manage Attendance]
C --> F[Upload Marks / Assignments]
C --> G[Profile Update]
C --> H[Logout]

D --> C
E --> C
F --> C
G --> C
H --> A

THE STUDENT PANEL
flowchart TD
A[Student Login Page] --> B{Verify Credentials}
B -->|Valid| C[Student Dashboard]
B -->|Invalid| A

C --> D[View Enrolled Courses]
C --> E[Check Attendance Status]
C --> F[View Marks & Academic Progress]
C --> G[Update Profile]
C --> H[Logout]

D --> C
E --> C
F --> C
G --> C
H --> A



