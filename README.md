# Volleyball

A mobile volleyball application built with React Native and Expo, featuring user authentication, league exploration, team information, and match schedules powered by API-Sports.

## Features

- User registration and login.
- Secure password hashing and token-based authentication.
- Persistent user sessions.
- Browse volleyball countries and leagues.
- Explore available league seasons.
- View teams participating in each league.
- Browse match schedules and results.
- Dark interface with a black and orange visual identity inspired by Karasuno from *Haikyuu!!*.

## Tech Stack

**Frontend**
- React Native
- Expo
- JavaScript
- AsyncStorage

**Backend**
- PHP
- MariaDB
- PDO

**External API**
- API-Sports Volleyball API

## Project Structure

```text
Volleyball/
├── assets/
├── backend/
│   ├── api/
│   └── config/
├── components/
├── screens/
├── App.js
├── AppNavigator.js
├── app.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- PHP 8.4 or compatible version
- MariaDB
- Expo Go
- API-Sports Volleyball API key

### Frontend Installation

```bash
npm install
npx expo start
```
### API Configuration

Copy the example configuration file:

```bash
copy config/api.example.js config/api.js
Then replace YOUR_LOCAL_IP with the local IP address of the computer running the PHP backend.

### Backend Configuration

Configure the following environment variables before starting the PHP server:

```text
DB_HOST=127.0.0.1
DB_PORT=3305
DB_NAME=volleyball_app
DB_USER=your_database_user
DB_PASSWORD=your_database_password
API_SPORTS_KEY=your_api_key
```

Configure the MariaDB database and required tables before running the application.

Start the PHP development server from the backend directory:

```bash
php -S 0.0.0.0:8000
```

Update the API base URL in the frontend to match your development environment.

## Notes

This project was developed as a personal portfolio project. The backend currently uses a local development environment, so additional configuration is required for deployment.

API-Sports usage is subject to its subscription plan and daily request limits.

## License

See the [LICENSE](LICENSE) file.