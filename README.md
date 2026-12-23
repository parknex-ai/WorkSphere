# WorkSphere
### Internal Workspace & Collaboration Platform
**Developed by Parknex AI**

WorkSphere is an internal collaboration platform that brings ideas, meetings, projects, tasks, discussions, and employee management into one workspace.

The frontend is built using React and Vite. It currently uses mock data and local React state. Backend integration is the next development phase.

## 1. Technology Stack

- React
- Vite
- JavaScript
- Tailwind CSS v4
- React Router DOM
- Axios
- Lucide React
- Recharts
- React Hook Form
- Zod
- date-fns

## 2. Installation and Setup

Requirements: Node.js, npm, Git.

Clone the repository:

    git clone https://github.com/parknex-ai/WorkSphere.git
    cd WorkSphere/frontend

Install dependencies:

    npm install

Start development server:

    npm run dev

Build for production:

    npm run build

## 3. Frontend Modules

### Dashboard
Route: `/`

- Overview of ideas, projects, tasks and meetings.
- Recent activities.
- My tasks.
- Productivity overview.

### Ideas & Submission
Route: `/ideas`

- Create, edit and delete ideas.
- Search and filter ideas.
- Idea categories and statuses.
- Idea details and comments.
- Attachment selection and validation.

Statuses: New, Under Review, Approved, Rejected.

### Meeting Automation & Notifications
Route: `/meetings`

- Create, edit and cancel meetings.
- Search and filter meetings.
- Meeting date, time, duration and link.
- Reminder preferences: one day and fifteen minutes before.

Actual notification delivery is not implemented yet.

### Project & Task Management
Route: `/projects`

- Create and view projects.
- Project priority, deadline and progress.
- Create, edit and delete tasks.
- Assign tasks and set deadlines.
- Update task status.
- List and Kanban board views.
- Drag-and-drop task status updates.
- Frontend project progress synchronization based on completed tasks.

Task statuses: To Do, In Progress, In Review, Completed.

### Discussions
Route: `/discussions`

- Create, edit and delete discussions.
- Search and department filters.
- Like and unlike posts.
- Comments and nested replies.
- Link discussions to projects or ideas.
- Attachment selection and validation.

### Team Management
Route: `/team-management`

- View, add, edit and delete team members.
- Activate and deactivate members.
- Search and filter members.
- Department and status filters.
- Email validation and duplicate checks.

### Team Directory
Route: `/team-directory`

- Employee directory and profile cards.
- Employee details, designations and departments.
- Skills and bios.
- Search by name, role, department or skills.
- Add, edit and delete employee profiles.
- Activate and deactivate employees.

## 4. Project Structure

    frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── common/
    │   │   └── feedback/
    │   ├── context/
    │   ├── features/
    │   │   ├── dashboard/
    │   │   ├── ideas/
    │   │   ├── meetings/
    │   │   ├── projects/
    │   │   ├── discussions/
    │   │   ├── team-management/
    │   │   └── team-directory/
    │   ├── hooks/
    │   ├── layouts/
    │   ├── routes/
    │   ├── services/
    │   ├── styles/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── README.md

## 5. Branding

Parknex AI green design system:

| Element | Colour |
|---|---|
| Primary Green | #08C96B |
| Deep Green | #00A94F |
| Mint | #EAF8F0 |
| Soft Green | #CDEBD9 |
| Background | #F8FAF8 |
| White | #FFFFFF |
| Heading | #171A18 |
| Body Text | #454D47 |
| Muted Text | #788179 |
| Border | #DDEBE1 |

## 6. Backend Integration Requirements

The following are requirements for the backend developer, not existing API implementations.

### Authentication
- Login and logout.
- Secure authentication and session handling.
- Role-based access control.
- Department-based permissions.

### Dashboard
- Dashboard statistics.
- Recent activity.
- User-specific tasks and meeting summaries.

### Ideas
- CRUD operations.
- Idea status management.
- Comments.
- Attachment upload and retrieval.

### Meetings
- CRUD operations.
- Meeting scheduling.
- Reminder preferences.
- Notification scheduling and delivery.
- Notification history.

### Projects and Tasks
- Project CRUD.
- Task CRUD.
- Task assignment.
- Task status updates.
- Project progress calculation.
- Persistent project-task synchronization.

### Discussions
- Post CRUD.
- Likes and comments.
- Nested replies.
- Attachment storage.

### Team Management
- Employee CRUD.
- Departments and roles.
- Member activation and deactivation.
- Email uniqueness validation.

### Team Directory
- Employee profiles.
- Skills and department information.
- Search and filtering.
- Profile management.

### File Storage
- Secure file upload and download.
- File validation and size restrictions.
- Persistent attachment storage.

### Notifications
- In-app notifications.
- Email notifications.
- WhatsApp notifications.
- Meeting reminders.
- Task assignment and deadline notifications.

## 7. Important Integration Notes

- All current frontend data uses local React state and sample data.
- Data is not persisted after a page reload.
- Actual backend endpoints and request/response schemas are yet to be agreed upon.
- Axios is installed for API integration.
- The `services/` directory is intended for API service modules.
- Project-task synchronization currently works only in frontend state.
- Reminder preferences are collected but notifications are not sent.
- Attachment selection is implemented, but actual file uploads are not connected.
- Backend and frontend developers must agree on authentication, API contracts and error response formats.

## 8. Development Status

| Module | Status |
|---|---|
| Dashboard | Frontend implemented |
| Ideas & Submission | Frontend implemented |
| Meetings | Frontend implemented |
| Projects & Tasks | Frontend implemented |
| Discussions | Frontend implemented |
| Team Management | Frontend implemented |
| Team Directory | Frontend implemented |

**Current milestone:** Seven frontend modules implemented with interactive UI and mock data.

**Next milestone:** Backend APIs, database integration, authentication, file storage and frontend-backend integration.

## 9. Project Information

- Organization: Parknex AI
- Product: WorkSphere
- Frontend: React + Vite
- Backend: Pending integration

## 10. License

Internal Parknex AI project. All rights reserved.
