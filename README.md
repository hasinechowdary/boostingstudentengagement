# Boost Student Engagement - Express API (Sample)

This is a starter Express + MongoDB project to support the "Boosting Student Engagement in Community Service" initiative.
It includes models for Opportunities, Students, and Participation records, plus seed data and basic endpoints.

## Quick start

1. Copy `.env.example` to `.env` and edit `MONGO_URI` if needed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed sample data (optional):
   ```bash
   npm run seed
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. API endpoints:
   - `GET /` - health
   - `POST /api/opportunities` - create opportunity
   - `GET /api/opportunities` - list opportunities
   - `POST /api/students` - create student
   - `GET /api/students` - list students
   - `POST /api/participation/signup` - sign up a student (body: studentId, opportunityId, hours)
   - `POST /api/participation/:id/attend` - mark participation as attended

This is intentionally minimal but ready for extension (notifications, dashboards, mobile integration, auth, etc.).
