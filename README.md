# MySQL GUI Manager

A modern, real-time MySQL database management tool built with React and Node.js.

## Features

- 📊 **Real-time Database Management**: View and manage your MySQL databases in real-time
- 🔍 **Table Browser**: Browse all tables with row counts
- 📝 **Data Grid**: View, edit, and delete table data with pagination
- 💻 **SQL Query Editor**: Execute custom SQL queries with syntax highlighting
- 🎨 **Modern UI**: Clean, responsive interface built with React and TypeScript
- 🚀 **Fast Performance**: Optimized with connection pooling and React Query

## Tech Stack

### Backend

- Node.js + Express
- TypeScript
- MySQL2 (with connection pooling)
- CORS enabled

### Frontend

- React 18
- TypeScript
- Vite
- React Router
- TanStack Query (React Query)
- Axios

## Project Structure

```
mysql-gui-manager/
├── server/                  # Backend (Node.js + Express)
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── middlewares/    # Custom middlewares
│   │   ├── app.ts         # Express app setup
│   │   └── server.ts      # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── package.json
│   └── tsconfig.json
│
└── package.json           # Root workspace config
```

## Installation

### Prerequisites

- Node.js >= 18.0.0
- Yarn >= 1.22.0
- MySQL Server

### Setup

1. **Clone the repository**

   ```bash
   cd /Users/wooseunghyun/Dev/2025W_database
   ```

2. **Install dependencies**

   ```bash
   yarn install:all
   ```

3. **Configure environment variables**

   Server (create `server/.env`):

   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=shopdb
   PORT=3000
   ```

   Client (create `client/.env`):

   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

4. **Start the development servers**

   ```bash
   # Start both server and client
   yarn dev

   # Or start them separately
   yarn dev:server  # Backend on http://localhost:3000
   yarn dev:client  # Frontend on http://localhost:5173
   ```

## Usage

### Development

- **Run both servers**: `yarn dev`
- **Run backend only**: `yarn dev:server`
- **Run frontend only**: `yarn dev:client`

### Production

1. **Build the client**

   ```bash
   yarn build
   ```

2. **Start the server**
   ```bash
   yarn start
   ```

## API Endpoints

### Tables

- `GET /api/tables` - Get all tables
- `GET /api/tables/:tableName/columns` - Get table columns
- `GET /api/tables/:tableName/data?page=1&limit=50` - Get table data (paginated)

### Data Operations

- `POST /api/data/:tableName` - Insert data
- `PUT /api/data/:tableName` - Update data
- `DELETE /api/data/:tableName` - Delete data
- `GET /api/data/:tableName/row` - Get single row

### Query

- `POST /api/query` - Execute SQL query

## Features

### Dashboard

- Overview of all tables
- Total tables and rows count
- Quick navigation to table views

### Table View

- Paginated data grid
- Column information (type, keys)
- Delete rows functionality
- Responsive design

### Query Editor

- Execute custom SQL queries
- View query results in table format
- Error handling and validation
- Syntax highlighting support

## Security Notes

- SQL queries are validated to prevent dangerous operations (DROP, TRUNCATE, ALTER)
- CORS is enabled for development
- Connection pooling for better performance
- Environment variables for sensitive data

## Contributing

Feel free to submit issues and enhancement requests!

## License

ISC
