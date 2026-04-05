# Finance Manager API

A Node.js/Express backend API for financial records management with role-based access control.

## Quick Start

```bash
cd backend-api
npm install
npm start
```

API will run on `http://localhost:3001`

## Endpoints

### Health Check
- `GET /api/v1/health`

### Financial Records
- `GET /api/v1/records` - List all records (supports filters)
- `GET /api/v1/records/summary` - Dashboard metrics
- `GET /api/v1/records/categories` - Category breakdown
- `GET /api/v1/records/trends` - Monthly trends
- `GET /api/v1/records/:id` - Single record
- `POST /api/v1/records` - Create record
- `PUT /api/v1/records/:id` - Update record
- `DELETE /api/v1/records/:id` - Delete record

### User Accounts
- `GET /api/v1/auth/users` - List all users
- `GET /api/v1/auth/users/:id` - Single user
- `POST /api/v1/auth/users` - Create user
- `PATCH /api/v1/auth/users/:id/role` - Update role

## Testing with Role Headers

Add `x-user-role` header to test RBAC:
- `x-user-role: Admin` - Full access
- `x-user-role: Analyst` - Read + insights
- `x-user-role: Viewer` - Read only