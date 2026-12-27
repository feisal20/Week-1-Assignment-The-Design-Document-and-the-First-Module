# Umoja Community — Week 1

NestJS starter project for the Week 1 design document and in-memory Communities Module assignment.

## Requirements
- Node.js 18 or later
- npm
- NestJS CLI (optional if using the included project files)

## Install and run

```bash
npm install
npm run start:dev
```

The API runs at `http://localhost:3000` and uses the global `/api` prefix.

## Endpoints

### Create a community
```bash
curl -X POST http://localhost:3000/api/communities \
  -H "Content-Type: application/json" \
  -d '{"name":"Dagahaley Youth","description":"A youth community","type":"Youth"}'
```

### List communities
```bash
curl http://localhost:3000/api/communities
```

### Search by name
```bash
curl "http://localhost:3000/api/communities?search=dagahaley"
```

### Get one community
Use the `id` returned by the POST request:
```bash
curl http://localhost:3000/api/communities/COMMUNITY_ID
```

A missing ID returns HTTP 404.

## Tests

```bash
npm test
npm run test:e2e
```

The in-memory array is intentionally reset when the server restarts. The controller calls the service interface, so storage can be replaced by MongoDB in Week 2 without changing controller routes.

## Main assignment files
- `docs/design.md`
- `src/main.ts`
- `src/core/communities/community.interface.ts`
- `src/core/communities/communities.service.ts`
- `src/core/communities/communities.controller.ts`
- `src/core/communities/communities.module.ts`
- `src/core/communities/communities.service.spec.ts`
