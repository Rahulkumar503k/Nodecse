# Backend Server

## Starting the Server

To start the backend server, run:

```bash
cd backend
npm start
```

Or directly:
```bash
node server.js
```

## Requirements

1. **MongoDB must be running** on `mongodb://127.0.0.1:27017`
2. The server will run on **port 5000**
3. Make sure all dependencies are installed: `npm install`

## API Endpoints

- `POST /signup` - User registration
- `POST /login` - User login
- `POST /contact` - Submit contact form
- `GET /dashboard-data` - Protected route (requires JWT token)

## Troubleshooting

If you get "Could not connect to server" error:
1. Make sure MongoDB is running: Check Windows Services or run `mongod`
2. Make sure the backend server is running on port 5000
3. Check that no firewall is blocking port 5000
4. Verify the server started successfully by checking the console for "Server running on port 5000" and "MongoDB connected"

