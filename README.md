# Next.js 15 User Management Boilerplate

A modern, production-ready user management system built with Next.js 15, Material UI v6, Tailwind CSS, and TypeScript. This boilerplate provides a complete foundation for building scalable web applications with authentication, user CRUD operations, and a beautiful responsive UI.

## Features

- **Next.js 15** with App Router
- **TypeScript** with strict mode
- **Material UI v6** for component library
- **Tailwind CSS v3** for utility-first styling
- **React Query (TanStack Query)** for server state management
- **Zustand** for client state management
- **React Hook Form** with Zod validation
- **Dark mode** support with theme toggle
- **Responsive design** (mobile, tablet, desktop)
- **Authentication** system with protected routes
- **User management** with full CRUD operations
- **Advanced data table** with pagination, search, and filters
- **Form validation** with real-time error handling
- **Toast notifications** for user feedback
- **Loading states** and error boundaries
- **TypeScript** type safety throughout

## Tech Stack

### Core
- Next.js 15.x
- React 19.x
- TypeScript 5.x

### UI & Styling
- Material UI (MUI) v6
- Tailwind CSS v3
- @mui/x-data-grid
- @emotion/react & @emotion/styled

### State Management & Data Fetching
- TanStack Query (React Query) v5
- Zustand v4
- Axios

### Form Management
- React Hook Form v7
- Zod v3
- @hookform/resolvers

### Additional
- date-fns (date formatting)
- react-hot-toast (notifications)
- sharp (image optimization)

## Project Structure

```
nextjs-user-management/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (auth)/              # Auth route group
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (dashboard)/         # Dashboard route group
│   │   │   ├── users/
│   │   │   └── profile/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ui/                  # Reusable UI components
│   │   ├── forms/               # Form components
│   │   ├── tables/              # Table components
│   │   ├── layouts/             # Layout components
│   │   ├── features/            # Feature-specific components
│   │   └── providers/           # Context providers
│   ├── lib/
│   │   ├── api/                 # API client & endpoints
│   │   ├── hooks/               # Custom React hooks
│   │   ├── utils/               # Utility functions
│   │   ├── constants/           # Constants & enums
│   │   └── validators/          # Zod schemas
│   ├── types/                   # TypeScript types
│   ├── store/                   # Zustand stores
│   ├── config/                  # Configuration files
│   ├── styles/                  # Global styles
│   └── middleware.ts            # Next.js middleware
├── public/                      # Static assets
├── .env.example                 # Environment variables template
├── .env.local                   # Local environment variables
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json

```

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nextjs-user-management-boilerplate
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and configure your API URL:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_NAME=User Management System
NEXT_PUBLIC_APP_VERSION=1.0.0
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## API Integration

This boilerplate is designed to work with a REST API. You need to set up your backend API with the following endpoints:

### Authentication Endpoints
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user

### User Management Endpoints
- `GET /users` - Get users list (with pagination, search, filters)
- `GET /users/:id` - Get user by ID
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Expected API Response Format

**Success Response:**
```json
{
  "data": { /* response data */ },
  "message": "Success message",
  "success": true
}
```

**Error Response:**
```json
{
  "message": "Error message",
  "statusCode": 400,
  "errors": {
    "field": ["Error message"]
  }
}
```

**Users List Response:**
```json
{
  "users": [ /* array of users */ ],
  "total": 100,
  "page": 1,
  "limit": 10,
  "totalPages": 10
}
```

## Features Guide

### Authentication

The boilerplate includes a complete authentication system:

- **Login page** (`/login`) - Email and password authentication
- **Register page** (`/register`) - User registration with validation
- **Protected routes** - Automatic redirect for unauthenticated users
- **Token management** - Automatic token attachment to requests
- **Persistent auth** - Auth state persisted in localStorage

### User Management

Complete CRUD operations for user management:

- **Users list** (`/dashboard/users`) - DataGrid with pagination, search, and filters
- **Create user** (`/dashboard/users/create`) - Form with validation
- **User detail** (`/dashboard/users/:id`) - View user information
- **Edit user** (`/dashboard/users/:id/edit`) - Update user information
- **Delete user** - Confirmation dialog before deletion

### Dark Mode

Toggle between light and dark themes:
- Click the theme toggle button in the header
- Theme preference is saved in localStorage
- Smooth transition between themes

### Responsive Design

The application is fully responsive:
- Mobile-first design approach
- Collapsible sidebar on mobile
- Responsive tables and grids
- Touch-friendly interface

## Customization

### Theme Configuration

Edit `src/config/theme.ts` to customize:
- Primary and secondary colors
- Typography settings
- Component styles
- Dark mode colors

### API Client

Configure API settings in `src/lib/api/client.ts`:
- Base URL
- Request timeout
- Request/response interceptors
- Error handling

### Routes

Define routes in `src/lib/constants/routes.ts`:
```typescript
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  // Add your custom routes
};
```

### Validation Schemas

Add or modify validation schemas in `src/lib/validators/`:
```typescript
export const customSchema = z.object({
  field: z.string().min(1, 'Required'),
});
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

Build the application:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:3001` |
| `NEXT_PUBLIC_APP_NAME` | Application name | `User Management System` |
| `NEXT_PUBLIC_APP_VERSION` | Application version | `1.0.0` |

## Best Practices

### TypeScript
- Use strict mode
- Define types for all components and functions
- Avoid `any` type

### Components
- Keep components small and focused
- Use composition over inheritance
- Extract reusable logic into custom hooks

### State Management
- Use React Query for server state
- Use Zustand for client state
- Avoid prop drilling

### Styling
- Use Tailwind for layout and spacing
- Use MUI components for UI elements
- Keep styles consistent

### API Calls
- Use React Query hooks for data fetching
- Implement proper error handling
- Show loading and error states

## Troubleshooting

### Peer Dependency Warnings

If you encounter peer dependency warnings during installation, use:
```bash
npm install --legacy-peer-deps
```

### Type Errors

Run type checking to identify issues:
```bash
npm run type-check
```

### Build Errors

Clear Next.js cache and rebuild:
```bash
rm -rf .next
npm run build
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and type checking
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Create an issue on GitHub
- Check existing documentation
- Review the code examples

## Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Material UI](https://mui.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Query](https://tanstack.com/query)
- [Zustand](https://zustand-demo.pmnd.rs/)

## Changelog

### Version 1.0.0
- Initial release
- Complete authentication system
- User management with CRUD operations
- Dark mode support
- Responsive design
- TypeScript support
