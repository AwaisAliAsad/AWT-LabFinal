# Rendering decisions

| Page | Strategy | Reason |
| --- | --- | --- |
| `/` | SSG (`force-static`) | The text is the same for everyone and needs no data, so it is built once and served from the CDN. |
| `/resources` | SSR (`force-dynamic`, `no-store`) | The list depends on `q` and `page` in the URL. Caching every combination has little value, and users expect a current list. |
| `/resources/[id]` | ISR (`revalidate = 60`) | Room details rarely change. Visitors get a cached page, and an edit in the API shows up after about a minute. New ids are generated on first visit. |
| `/dashboard` | Client Component (TanStack Query) in a dynamic server page | Bookings are private and change while the user is on the page. The optimistic update and rollback need state in the browser. The server page checks the login and loads the room options. |
| `/staff` | SSR (dynamic, not cached) | Private data that must be current. The server checks the role before it fetches anything. |
| `/login` | Static page with a Client Component form | The page is the same for everyone; the form needs state and calls NextAuth from the browser. |

The navigation bar reads the session in a small Client Component (`NavLinks`). Reading it in the
shared layout would use cookies there, which would make every page dynamic and lose SSG and ISR.
