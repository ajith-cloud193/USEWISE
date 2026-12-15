# Architecture

USEWISE is a modular monolith: a React frontend and one FastAPI backend.

```mermaid
flowchart TD
    U[Browser] --> F[React frontend]
    F -->|REST over HTTPS| B[FastAPI backend]
    B --> D[(PostgreSQL)]
    B --> P[Razorpay test mode]
    B --> L[LLM API]
```

## Rules

- Python code calculates all prices and savings. The LLM only parses requests and explains results.
- The browser never receives secret keys.
- One product can have many listings: new, used, refurbished, rent or borrow.

## Backend modules

Auth, catalog and search, cart and orders, rentals, payments, compare engine, AI assistant, admin.
## Security Architecture

- Authentication is handled by the backend.
- Passwords must be securely hashed.
- Sensitive credentials are stored in environment variables.
- API endpoints must validate incoming requests.
- Payment verification must happen on the backend.
- Role-based access control protects admin operations.
- Database access is managed through the backend.

## Data Flow

1. User interacts with the React frontend.
2. Frontend sends HTTPS REST API requests.
3. FastAPI validates and processes requests.
4. Business logic communicates with PostgreSQL.
5. Payment requests are handled through Razorpay.
6. AI requests are processed through the LLM API.
7. Backend returns structured responses to the frontend.

## Deployment Architecture

- Frontend: React and Vite.
- Backend: Python and FastAPI.
- Database: PostgreSQL.
- Containerization: Docker.
- CI/CD: GitHub Actions.
- Payment integration: Razorpay test mode.

## Future Scalability

- Add caching for frequently accessed products.
- Implement background jobs for notifications.
- Add centralized logging and monitoring.
- Introduce automated testing in CI/CD.
- Improve database indexing and query performance.
-