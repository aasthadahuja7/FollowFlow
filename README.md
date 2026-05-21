# FollowFlow Lead Management System

FollowFlow is a proactive lead management solution built on the MERN stack. Designed to move beyond static data entry, this system focuses on maintaining momentum in the sales pipeline by identifying neglected opportunities and ensuring timely engagement.

## Strategic Features

### Intelligent Lead Monitoring
The system monitors the health of your pipeline by tracking the time elapsed since the last interaction. Leads are automatically categorized based on their engagement status:
*   **Active**: Leads with recent updates (within 24 hours).
*   **Pending**: Leads that have not been touched for over 24 hours.
*   **At Risk**: Leads requiring urgent attention after 48 hours of inactivity.

### Proactive Follow-Up Management
Timely communication is critical to conversion. FollowFlow provides a dedicated system to manage follow-up schedules:
*   **Automated Alerts**: Missed follow-up dates trigger priority alerts on the main dashboard.
*   **Visual Indicators**: Leads with overdue tasks are highlighted within the interface to ensure they are prioritized during the next session.

### Dynamic Lead Prioritization
To help sales teams focus their efforts effectively, the system calculates lead priority based on interaction frequency:
*   **High Priority**: Leads with consistent, recent engagement.
*   **Medium/Low Priority**: Leads that have gradually cooled, allowing for targeted re-engagement strategies.

### Integrated Analytics Dashboard
The dashboard provides a high-level overview of the sales pulse, offering real-time counts of total leads, active opportunities, and critical follow-ups. This allows for data-driven decision-making without the need for manual reporting.

## Technical Architecture

*   **Frontend**: React.js with Chakra UI for a responsive and accessible interface.
*   **State Management**: Redux Toolkit (RTK Query) for efficient data fetching and cache management.
*   **Backend**: Node.js and Express.js providing a robust REST API.
*   **Database**: MongoDB with Mongoose, utilizing virtuals for real-time status calculations.
*   **Authentication**: Secure session-based authentication via Passport.js.

## Installation and Setup

### 1. Repository Setup
```bash
git clone https://github.com/aasthadahuja7/FollowFlow.git
cd FollowFlow
```

### 2. Backend Configuration
```bash
cd server
npm install
# Configure your .env file with MONGODB_URI and SECRET_KEY
npm run start
```

### 3. Frontend Configuration
```bash
cd ../client
npm install
npm run dev
```

## Best Practices for Users

*   **Daily Dashboard Review**: Begin each session by addressing the priority alerts and missed follow-ups listed on the dashboard.
*   **Consistent Activity Logging**: The system's intelligence relies on interaction data. Ensure all client touches are logged to maintain accurate priority and status rankings.
*   **Integrated Search**: Utilize the search functionality to navigate large lead databases efficiently.

---
FollowFlow aims to bridge the gap between simple contact storage and active sales enablement.
