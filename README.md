# InsureCore

Digital Insurance Policy, Underwriting & Claims Management Platform — local demonstration prototype.

## Requirements
- Node.js 18+
- npm
- Visual Studio Code or another editor

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Included workspace
Overview, Quotes, Products, Coverage, Policies, Endorsements, Renewals, Claims, Evidence, Assessment, Appeals, Settlement and Audit Trail.

## API routes
- GET `/api/dashboard`
- GET/POST `/api/{module}`
- GET/PUT/DELETE `/api/{module}/{id}`

Supported module keys: `quotes`, `products`, `coverage`, `policies`, `endorsements`, `renewals`, `claims`, `evidence`, `assessments`, `appeals`, `settlements`, `audit`.

## Prototype boundary
This is a local educational prototype. Records are held in server memory and reset when the server restarts. The role selector is visual only. No authentication, RBAC, persistent PostgreSQL database, real document storage, payment gateway, external identity verification, email/SMS provider, Python/FastAPI service, Redis jobs, Docker stack, automated test suite, CI/CD or production deployment is included. Do not use real customer, policy, claim or payment data.

## Build check
```bash
npm run build
```
# Insurecore
