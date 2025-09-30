# Signup Microservice
# Signup Microservice (Signup MS)

Handles **user onboarding & verification** before handing over to Auth MS (Azure AD B2C).

## Features
- Signup user (create in AD B2C + store metadata in Postgres).
- Send OTP (mocked).
- Verify user and activate in DB + AD B2C.
- Does NOT issue tokens → Auth MS handles login & JWT.

## Setup
```bash
npm install
npm run dev
