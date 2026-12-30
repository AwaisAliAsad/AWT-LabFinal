# Campus Study Rooms

CSC337 Advanced Web Technologies, Lab Final. Awais Ali Asad, FA23-BCS-022.

Live site: https://fa23-bcs-022-rooms.vercel.app ([health check](https://fa23-bcs-022-rooms.vercel.app/api/health))

Variant 2 (last digit 2, and 2 mod 4 = 2): **Study room / Booking**. A booking that overlaps another
one in the same room returns 409.

## Run it

```bash
npm install
npm install --prefix mock-api
cp .env.example .env.local   # then set NEXTAUTH_SECRET
npm run api                  # API on http://localhost:4000
npm run dev                  # site on http://localhost:3000, in a second terminal
```

Test users: `student1` / `pass1234` and `staff1` / `pass1234`.
Extra students, same password: `awais`, `ayesha`, `arsalan`, `asjad`, `ahsan`.

`npm test` runs the Jest component tests and the Playwright test. Playwright uses the installed Google Chrome.

## Where things are

| Question | Files |
| --- | --- |
| Q1 Rendering | `app/`, `DECISIONS.md` |
| Q2a TanStack Query | `lib/useBookings.ts`, `components/BookingForm.tsx`, `components/BookingList.tsx` |
| Q2b NextAuth | `lib/auth.ts`, `middleware.ts`, server role checks in `lib/route.ts` and `app/staff/page.tsx` |
| Design | `app/globals.css`, `components/RoomPlan.tsx` (plan drawn from the seat count), `components/DayBar.tsx` (slot within opening hours) |
| Q3 Tests | `__tests__/`, `e2e/`, `evidence/tests.png` |
| Q4 Health and logs | `app/api/health/route.ts`, `lib/logger.ts`, `evidence/logs.txt` |

## The API

`mock-api/` implements the endpoints from the exam paper. It adds one: `GET /api/v1/bookings`
(staff only), because staff need a list before they can change a status. Data is held in memory,
so bookings are lost when the API restarts, which on Vercel can happen at any time.

## Deploy to Vercel

Two projects from this repository:

1. API: root directory `mock-api`, environment variable `JWT_SECRET`.
2. Site: root directory `.`, environment variables `API_BASE_URL` (the API project's URL) and `NEXTAUTH_SECRET`.
