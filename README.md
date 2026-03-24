# HR Recruitment & Onboarding Portal

A complete Angular 19 HR recruitment management system with 5 pages.

## Pages

1. **Candidate Registration** - Full registration form with skills multi-select, resume upload
2. **HR Dashboard** - Stats cards + candidates table with action buttons
3. **Schedule Interview** - Schedule HR/Technical/Manager/Final rounds
4. **Interview Feedback** - Star rating, feedback form, status decision
5. **Hiring Status Tracker** - Beautiful stepper timeline UI showing candidate journey

## Tech Stack

- Angular 19 (Standalone Components)
- Reactive Forms (FormControl, FormGroup, FormArray, FormBuilder)
- json-server (mock REST API from db.json)
- Custom SCSS (no external UI library needed)

## Quick Start

### Step 1: Install dependencies

```bash
npm install
```

### Step 2: Start json-server (backend)

```bash
npm run json-server
```

This starts the mock REST API at `http://localhost:3000`

### Step 3: Start Angular app (new terminal)

```bash
npm start
```

App runs at `http://localhost:4200`

### Or run both together

```bash
npm run start:all
```

## API Endpoints (json-server)

| Method | Endpoint         | Description            |
|--------|------------------|------------------------|
| GET    | /candidates      | Get all candidates     |
| POST   | /candidates      | Register new candidate |
| GET    | /interviews      | Get all interviews     |
| POST   | /interviews      | Schedule interview     |
| GET    | /feedbacks       | Get all feedbacks      |
| POST   | /feedbacks       | Submit feedback        |

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   └── navbar/              # Navigation component
│   ├── pages/
│   │   ├── candidate-registration/
│   │   ├── hr-dashboard/
│   │   ├── schedule-interview/
│   │   ├── interview-feedback/
│   │   └── hiring-status-tracker/
│   ├── shared/
│   │   ├── models/              # TypeScript interfaces
│   │   └── services/            # API service
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── styles.scss                  # Global styles
└── index.html
db.json                          # Mock database
```

## Hiring Status Flow

```
Applied → HR Scheduled → HR Cleared → Technical Round 
→ Technical Cleared → Manager Round → Selected → Offer Released → Joined
```

## Features

- Angular 19 Standalone Components
- Reactive Forms with proper validation
- Skills multi-select chip UI
- Star rating component
- Stepper/Timeline UI for hiring journey
- Search & filter candidates
- Progress bar per candidate
- Responsive design
- Material Icons integration
- Google Fonts (Inter)
