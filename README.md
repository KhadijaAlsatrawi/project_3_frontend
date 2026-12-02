# gatherly
__Event Management System__

## Overview
gatherly is an event management system where creators can create update and delete events, and users can join these events.

## Live Application

- **Frontend:** Deployed frontend
- **Backend API:** Deployed Backend
- **Backend Repository:** Backend Github Repository

## Screenshots

## Technologies Used
- React
- Vite
- React Router
- Axios
- CSS
- leaflet + open street 
- react-toastify 
- antD
- exceljs
- react-barcode

## Features
1. Sign up and Sign in
2. Event management
3. Guest management
4. Role management
5. Photo upload
6. Join events and generate invites
7. Request creator role
8. Export to Excel 

## Project Structure
```text
src/
├── assets/
├── components/
├── context/
├── pages/
├── services/
├── App.jsx
└── main.jsx
```

## Getting Started
### Prerequisites

Install the following before running the project:

- node.js
- The backend API has to be working.

## Installation

### 1. Clone the repository
```
git clone https://github.com/KhadijaAlsatrawi/project_3_frontend.git
cd project_3_frontend
```
### 2. Install dependencies
```
npm i
```
### 3. Create the environment file
Create a `.env` file in the root directory:
```
VITE_BACK_END_SERVER_URL=http://localhost:3000
```
### 4. Start the development server
```
npm run dev
```
Go to:

```
http://localhost:5173
```

## Routes
| Route | page     | Description                |
|-------|----------|----------------------------|
| /     | Homepage | The main page for everyone |

### Auth Routes
| Route    | page       | Description           |
|----------|------------|-----------------------|
| /sign-up | SignupPage | Sign up to the system |
| /sign-in | SignInPage | Sign in to the system |

### Admin Routes
| Route  | page           | Description                              |
|--------|----------------|------------------------------------------|
| /admin | AdminDashboard | Display admin stats and creator request  |

### Event Routes
| Route                 | page           | Description                                       |
|-----------------------|----------------|---------------------------------------------------|
| /events/create        | CreateEvent    | Create a new event                                |
| /events               | GetAllEvents   | List all events                                   |
| /events/my-events     | GetAllMyEvents | List all the events created by the logged in user |
| /events/:eventId      | GetOneEvent    | Display one event details                         |
| /events/:eventId/edit | UpdateOneEvent | Edit one event                                    |

### Guest Routes
| Route                 | page           | Description                                   |
|-----------------------|----------------|-----------------------------------------------|
| /guests/create        | CreateOneGuest | Create a new guest                            |
| /guests               | GetAllGuests   | List all guests created by the logged in user |
| /guests/:guestId      | GetOneGuest    | Display one guest details                     |
| /guests/:guestId/edit | UpdateGuest    | Edit one guest                                |

### Invite Routes
| Route               | page         | Description                             |
|---------------------|--------------|-----------------------------------------|
| /invites/:inviteId  | GetOneInvite | Display the details of one invite       |
| /invites/my-invites | GetMyInvites | List all invites for the logged in user |

## User Stories
1. As a user (Event Creator), I want to be able to create new events, so I can organize business gatherings and activities.
2. As a user (Event Creator), I want to be able to view all events, so I can browse the events available on the platform.
3. As a user (Event Creator), I want to be able to view event details, so I can access information about a specific event.
4. As a user (Event Creator), I want to be able to edit event details, so I can keep event information accurate and updated.
5. As a user (Event Creator), I want to be able to delete events, so I can remove cancelled or unwanted events.
6. As a user (Event Creator), I want to be able to assign a category to an event, so I can organize events based on their industry or purpose.
7. As a user (Event Creator), I want to be able to assign an event type, so I can specify the format of the event.
8. As a user (Event Creator), I want to be able to set the event date, time, and location, so guests know when and where the event will take place.
9. As a user (Event Creator), I want to be able to set the expected number of attendees, so I can plan the event accordingly.
10. As a user (Event Creator), I want to be able to add new guests, so I can build a guest list for my events.
11. As a user (Event Creator), I want to be able to view all guests, so I can manage my guest list.
12. As a user (Event Creator), I want to be able to assign guests to an event, so I can manage the guests of each event.
13. As a user (Event Creator), I want to be able to view the total number of attendees, so I can monitor event attendance.
14. As a user (Normal User), I want to be able to register using my full name and email, so I can access the platform.
15. As a user (Normal User), I want to be able to log in to my account, so I can access my invitations and events.
16. As a user (Normal User), I want to be able to view all available events, so I can discover upcoming events.
17. As a user (Normal User), I want to be able to view event details, so I can learn more about an event before attending.
18. As a user (Normal User), I want to be able to view my invitations, so I can keep track of events I have been invited to.
19. As a user (Normal User), I want to be able to view my unique invitation code, so I can use it to identify my invitation.
20. As a user (Normal User), I want to be able to join an event.
21. As a user (Normal User), I want to be able to drop from events I joined.

## Future Enhancements
1. Making public and private events. 

## Team Members

| Name         | GitHub           |
| ------------ | ---------------- |
| Aya Ismail   | [aya-245](https://github.com/aya-245)          |
| Noor Albari  | [NoorAlbari](https://github.com/NoorAlbari)       |