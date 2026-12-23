# Assignment 2 — Personal Portfolio Management System
**Name:** Daniil Kharchenko  
**Group:** SE2514

## Objective
Build a REST API using Node.js, Express, modular routing, MVC-style separation and middleware.

## 1. Project initialization
Run `npm install` to install dependencies. The original setup uses `npm init -y` and `npm install express`.

## 2. Express server
Run `npm start`. The server listens on port 3000 and parses JSON using `express.json()`.

## 3. MVC architecture
The model manages an in-memory array; the controller handles requests and responses; routes connect HTTP methods to controller functions. No frontend is required. Data resets when the server restarts.

## 4. Modular routing
`routes/profileRoutes.js` is mounted at `/api/profiles` in `app.js`.

## 5. CRUD endpoints
| Method | Endpoint | Success |
|---|---|---|
| GET | /api/profiles | 200 |
| GET | /api/profiles/:id | 200 |
| POST | /api/profiles | 201 |
| PUT | /api/profiles/:id | 200 |
| DELETE | /api/profiles/:id | 200 |

Example POST or PUT body (application/json):
```json
{"name":"Alex Smith","email":"alex@example.com","title":"Developer","biography":"IT student"}
```

## 6. Middleware and error handling
Validation requires four non-empty string fields and an email format. Invalid data returns 400, missing profiles and unknown routes return 404, and unexpected errors return 500 through centralized error middleware.

## 7. Postman testing


I tested the REST API using Postman Collection Runner. All 10 automated tests passed successfully with zero failed tests and zero execution errors.

The tests verified CRUD operation status codes, input validation, missing resources, unknown routes, and malformed JSON handling.

Total tests: 10

Passed: 10

Failed: 0

Success rate: 100%

Average response time: 4 ms


## Screenshots
![Postman Test ](screenshots/postman_results.png) 

![Terminal and structure](screenshots/Снимок экрана 2026-12-23 090957.png)
![Screenshot 2](screenshots/Снимок экрана 2026-12-23 091819.png)


![Screenshot 3](screenshots/Снимок экрана 2026-12-23 091939.png)

## Summary
The project demonstrates CRUD, separation of responsibilities, JSON responses and error handling. 
