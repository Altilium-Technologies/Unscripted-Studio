
# Unscripted Studios

**Your Voice. Your Story. Our Studio.**

A premium podcast recording and creative content production studio website, designed for storytellers, creators, entrepreneurs, and brands.

## Project Overview

Unscripted Studios provides a professional digital platform where customers can explore studio facilities, discover production services, compare packages, read blogs, and submit booking inquiries.

The application follows a modular, scalable, and maintainable architecture.

## Technology Stack

### Frontend

- React.js
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router DOM

### Backend

- Booking management API
- Database integration
- Secure admin authentication
- Server-side form validation

## Brand Guidelines

| Colour | Hex Code | Usage |
|---|---|---|
| White | #FFFFFF | Primary background |
| Yellow | #FFDF20 | Primary accent and CTA |
| Red | #E31B23 | Secondary accent |
| Black | #171717 | Typography and contrast |

The official Unscripted Studios logo must be preserved without modification.

## Website Pages

- Home
- About Us
- Services
- Pricing
- Blog
- Blog Details
- Contact
- Booking
- Admin Dashboard

## Studio Services

- Podcast Shooting
- Reels Shooting
- Video Interviews
- YouTube Content Production
- Multicam Recording
- Live Streaming
- Audio Recording and Mastering
- Brand and Promotional Videos

## Key Features

- Fully responsive website
- Modular React components
- Professional studio gallery
- Configurable pricing packages
- Blog listing and individual article pages
- Booking inquiry management
- Secure admin dashboard
- SEO-friendly page metadata
- Smooth animations and transitions
- WhatsApp and social media integration support


## Installation and Setup

### Prerequisites

- Node.js 22 or later, compatible with the project's dependencies
- npm
- Git
- Visual Studio Code or any preferred IDE

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a local `.env` file using `.env.example` as a reference.

Configure the required backend API, database connection,
authentication and notification settings according to
the implemented backend.

Do not commit sensitive credentials to Git.

### 3. Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### 4. Create Production Build

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

## Booking Management Workflow

1. Customer selects a service or package.
2. Customer completes the booking inquiry form.
3. The backend validates the submitted information.
4. The inquiry is stored in the database.
5. The inquiry appears in the admin dashboard.
6. The studio administrator reviews the request.
7. The administrator confirms or rejects the booking.

Submitting an inquiry does not automatically confirm
a recording session.

## Admin Dashboard Requirements

The admin dashboard must provide:

- Secure administrator authentication
- View all booking inquiries
- Search and filter bookings
- Individual booking details
- Update booking status
- Export booking details as CSV

### Booking Statuses

- Pending
- Confirmed
- Completed
- Cancelled

Only authorized administrators should have access
to customer information.

## Content Management

Website content should be maintained in dedicated
configuration and data files.

- Studio information: `src/config/siteConfig.ts`
- Services: `src/data/services.ts`
- Facilities: `src/data/facilities.ts`
- Pricing: `src/data/pricing.ts`
- Blogs: `src/data/blogs.ts`

Prices, contact information, studio address and social
media links must be updated using verified business details.

## Security

- Protect administrator routes and backend endpoints.
- Validate booking information on the server.
- Store credentials in secure environment variables.
- Prevent unauthorized access to customer data.
- Never expose database credentials in frontend code.

## Deployment

The website can be deployed using a compatible hosting
platform.

### GitHub Pages

Before the first deployment, open the repository's
**Settings → Pages → Build and deployment** and set
**Source** to **GitHub Actions**. The workflow token cannot
create the Pages site automatically.

The `main` branch workflow builds the site and deploys
`dist/client` to GitHub Pages.

Before deployment:

- Configure the production database.
- Configure administrator authentication.
- Set production environment variables.
- Verify backend API connectivity.
- Test the booking submission workflow.
- Verify responsive layouts and navigation.
- Complete a successful production build.

## Code Standards

- Use TypeScript throughout the frontend.
- Follow modular component architecture.
- Maintain consistent naming conventions.
- Avoid duplicated business logic.
- Separate UI, data, services and configuration.
- Maintain accessible and semantic HTML.

## Future Enhancements

- Automated email notifications
- WhatsApp booking notifications
- Online payment integration
- Studio availability calendar
- Content management system
- Advanced booking analytics

## Copyright

© Unscripted Studios. All Rights Reserved.

All brand assets, logos and original website content
belong to Unscripted Studios.

