# RentNowPK - Vehicle Rental Marketplace Implementation Plan

Building a premium, full-featured vehicle rental marketplace for Pakistan with Next.js 16, Tailwind CSS v4, and Prisma.

## User Review Required

> [!IMPORTANT]
> **Authentication & Roles**: We'll use Supabase Auth. The vendor verification process requires a ID card and a 1-minute video. Listings will remain hidden until verified by an Admin.
> **Google Maps API**: Booking requires Google Maps for location suggestions. You will need to provide a Google Maps API Key.
> **Cloudinary**: For video and image storage, Cloudinary credentials are required.
> **Brevo (SMTP)**: For email notifications.

## Proposed Changes

### Phase 1: Project Initialization & Design System
- Initialize Next.js 16 with App Router and TypeScript.
- Configure Tailwind CSS v4 with custom brand colors (Green/Modern Gold/Dark Navy).
- Set up Radix UI for accessible components.
- Configure `next-themes` for Dark/Light mode support.

### Phase 2: Core Data & Auth
- **Database Schema (Prisma)**:
  - `User`: Roles (ADMIN, VENDOR, CUSTOMER).
  - `Agency`: Linked to VENDOR, stores verification status, ID card, video URL.
  - `Vehicle`: Linked to Agency, Daily/Monthly rates, With/Without driver.
  - `Booking`: Status (PENDING, ACCEPTED, REJECTED), Location from/to, Date range.
  - `Message`: Chat threads between Customer and Vendor.
  - `Notification`: Real-time alerts.
- **Supabase Auth**: Integration for social and email login.
Scaleable code - clean code

### Phase 3: Vendor Onboarding & Listings
- Account creation with Email and Phone.
- Verification step: Upload ID card and Video (Cloudinary).
- Listing management: Multi-step form for vehicle details, pricing, and availability.

### Phase 4: Booking Experience
- Search/Filter engine for cars by city and type.
- Detail page with rich imagery and "Check Availability" modal.
- Location integration using `react-google-autocomplete` or similar for Pakistan geodata.

### Phase 5: Chat & Booking Cards
- Real-time chat system using PostgreSQL/Server Actions or WebSockets (if needed).
- Booking cards within the chat that vendors can Accept/Reject.
- Notification "Ring bell" and "Seen" status.

### Phase 6: Dashboards
- **Admin**: Agency verification queue, user management.
- **Vendor**: Revenue stats, listing management, active chats.
- **Customer**: Booking history, active chats.

---

## Open Questions

1. **Google Maps API Key**: Do you have a Google Maps API key ready, or should I mock the location suggestions for now?
2. **Cloudinary & Brevo**: Should I set up the environment variables placeholders for these services?
3. **Pakistan Specifics**: Are there specific cities or regions in Pakistan you want to prioritize in the search filters (e.g., Karachi, Lahore, Islamabad)?

## Verification Plan

### Automated Tests
- `npm run lint` for code quality.
- Prisma schema validation (`npx prisma validate`).
- Automated tests for Auth role redirects.

### Manual Verification
- Testing the multi-role flow: Signup as Customer -> Browse -> Book -> Signup as Vendor -> Approve.
- Verifying the "Video Message" upload to Cloudinary.
- Testing responsive layout on mobile/tablet vs desktop.
