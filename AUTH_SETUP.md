# Authentication Setup Guide

## Overview

This app uses [Better Auth](https://www.better-auth.com/) for authentication with support for:

- Email/Password authentication
- GitHub OAuth
- Google OAuth

## Setup Instructions

### 1. Environment Variables

Update your `.env` file with the following OAuth credentials:

```env
# Better Auth Configuration
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_secret_here

# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### 2. GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - **Application name**: NodeFlow (or your app name)
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Copy the `Client ID` and generate a `Client Secret`
5. Add them to your `.env` file

### 3. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure the OAuth consent screen if prompted
6. Select "Web application" as the application type
7. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
8. Copy the `Client ID` and `Client Secret`
9. Add them to your `.env` file

### 4. Database Migration

The authentication tables are already set up via Prisma. If you need to reset:

```bash
npx prisma migrate reset
npx prisma generate
```

## Available Routes

- `/login` - Login page with email/password and social login
- `/signup` - Signup page for new users
- `/` - Protected home page (redirects to login if not authenticated)

## Features

✅ Email/Password authentication  
✅ GitHub OAuth login  
✅ Google OAuth login  
✅ User session management  
✅ Logout functionality  
✅ Form validation with Zod  
✅ Toast notifications for errors/success  
✅ Responsive UI with shadcn/ui components  
✅ Protected routes

## Components

### LogoutButton

A reusable logout button component that handles user sign-out:

```tsx
import { LogoutButton } from "@/features/auth/components";

<LogoutButton />;
```

### UserNav

A complete user navigation component that displays user info and logout button:

```tsx
import { UserNav } from "@/features/auth/components";

<UserNav />;
```

The UserNav component automatically:

- Fetches and displays current session
- Shows user avatar (or placeholder)
- Displays user name and email
- Includes logout button

## Testing

1. Start the development server:

```bash
npm run dev
```

2. Visit `http://localhost:3000/signup` to create an account
3. Visit `http://localhost:3000/login` to sign in
4. Test social logins (requires OAuth credentials)

## Troubleshooting

**OAuth redirects not working?**

- Make sure `BETTER_AUTH_URL` matches your app URL
- Verify callback URLs in OAuth app settings match exactly
- Check that OAuth credentials are correctly set in `.env`

**Authentication errors?**

- Check that database migrations are up to date
- Verify `BETTER_AUTH_SECRET` is set
- Look at server logs for detailed error messages
