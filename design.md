# Umoja Community — Core Design Document

## 1. User Stories

1. As a visitor, I want to view a list of communities so that I can discover groups.
2. As a visitor, I want to search communities by name so that I can find a relevant group quickly.
3. As a visitor, I want to open a community page by its ID so that I can read its details.
4. As a member, I want to create a community so that people with shared interests can connect.
5. As a member, I want each community to have a clear name, description and type.
6. As a community admin, I want to manage my community so that its information stays accurate.
7. As a member, I want to join a community so that I can participate in its activities.

## 2. Roles

- **Admin:** Creates and manages a community, updates its details, and oversees membership.
- **Member:** Views and searches communities, creates a community, and joins communities. A community creator becomes its admin.

## 3. Entities

1. **User**
   - `id`: unique identifier
   - `name`: user's display name
   - `email`: unique email address
   - `createdAt`: account creation date
2. **Community**
   - `id`: unique identifier
   - `name`: community name
   - `description`: explanation of the community
   - `type`: category/type of community
   - `createdAt`: creation date
3. **Membership**
   - `id`: unique identifier
   - `userId`: ID of the member
   - `communityId`: ID of the community
   - `role`: Admin or Member
   - `joinedAt`: date the user joined
4. **Event**
   - `id`: unique identifier
   - `communityId`: community hosting the event
   - `title`: event title
   - `description`: event details
   - `startsAt`: event start date and time
5. **Notification**
   - `id`: unique identifier
   - `userId`: recipient user
   - `message`: notification text
   - `read`: whether it has been read
   - `createdAt`: creation date

## 4. API

All routes use the global `/api` prefix.

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/api/communities` | List communities; optional `?search=name` filters by name | 200 |
| GET | `/api/communities/:id` | Get one community by ID; 404 if missing | 200 |
| POST | `/api/communities` | Create a community using `name`, `description`, and `type` | 201 |
