# Personal Tech Journal

A minimal blogging platform for developers to log daily learnings, code snippets, and technical insights. Built with React, Express, PostgreSQL, and Replit Auth.

## Overview

This application allows developers to:
- Write and publish technical blog posts using Markdown
- Organize posts with tags
- Search and filter posts by keywords or tags
- Sign in with GitHub via Replit Auth
- Enjoy dark/light theme support

## Recent Changes

### 2024-11-09: Initial Implementation
- Set up full-stack architecture with React frontend and Express backend
- Implemented Replit Auth for GitHub OAuth authentication
- Created PostgreSQL database with users, posts, and sessions tables
- Built complete CRUD API for blog posts with search functionality
- Integrated Markdown editor with live preview
- Implemented tag system for post organization
- Added responsive UI with dark/light theme toggle

## Project Architecture

### Frontend (`client/`)
- **Framework**: React with TypeScript, Wouter for routing
- **UI Components**: Shadcn UI with Tailwind CSS
- **State Management**: TanStack Query for server state
- **Key Pages**:
  - Landing page for non-authenticated users
  - Home page with post listing, search, and filtering
  - Post creation/editing with Markdown editor
  - Individual post view with edit/delete for authors

### Backend (`server/`)
- **Framework**: Express.js with TypeScript
- **Authentication**: Replit Auth with OpenID Connect
- **Database**: PostgreSQL via Drizzle ORM
- **Session Storage**: PostgreSQL-based sessions

### Database Schema (`shared/schema.ts`)
- **users**: Stores user profiles from Replit Auth (id, email, firstName, lastName, profileImageUrl)
- **posts**: Blog posts (id, userId, title, content, tags[], createdAt, updatedAt)
- **sessions**: Session storage for authentication

## API Routes

### Authentication
- `GET /api/login` - Initiates GitHub OAuth flow
- `GET /api/logout` - Logs out user
- `GET /api/auth/user` - Returns current user (protected)

### Posts
- `GET /api/posts` - List all posts with optional search/tag filtering
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post (protected)
- `PATCH /api/posts/:id` - Update post (protected, author only)
- `DELETE /api/posts/:id` - Delete post (protected, author only)

## User Preferences

None specified yet.

## Technical Details

### Authentication Flow
1. User clicks "Sign in with GitHub"
2. Redirected to Replit Auth OAuth flow
3. Upon successful authentication, user is created/updated in database
4. Session is stored in PostgreSQL
5. User is redirected back to application

### Post Management
- Posts support Markdown formatting with live preview
- Tags are stored as PostgreSQL arrays for efficient querying
- Full-text search across post titles and content
- Reading time calculation based on word count
- Automatic excerpt generation from content

### Theme System
- Light and dark themes using Tailwind dark mode
- Theme preference stored in localStorage
- Smooth transitions between themes
- Indigo accent color throughout the app

## Running the Project

The application automatically starts with `npm run dev`, which:
1. Starts the Express server on port 5000
2. Serves the Vite development build
3. Connects to PostgreSQL database
4. Initializes session storage

Database migrations are applied with: `npm run db:push`

## Environment Variables

The following environment variables are automatically provided by Replit:
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Secret for session encryption
- `REPL_ID` - Replit application ID for OAuth
- `ISSUER_URL` - OAuth issuer URL (defaults to Replit)
