# Visit Tracker

Angular assessment app with login, home and summary pages, role based access and page visit tracking. All data is stored in localStorage.

## How to run

```
npm install
npm start
```

Open http://localhost:4200

## Users

| Username | Password | Role |
|---|---|---|
| user1@localhost | user1@12345678 | member |
| user2@localhost | user2@12345678 | member |
| admin1@localhost | admin1@87651234 | admin |

## Features

- Login with reactive form validation
- AuthService for login / logout / logged in user
- AuthGuard - home and summary only for logged in users
- RoleGuard - summary only for admin, member is redirected to home with a message
- LoginGuard - logged in user can't open login page again
- VisitService - saves every page visit of a member (user, page, time)
- Summary page - visit count, last visit and all visit times of every member
- Clear visits option on summary page
- Login stays after page refresh

## localStorage keys

- `users` - user list (added on first load)
- `loggedInUser` - current logged in user
- `pageVisits` - page visits of members

## Structure

```
src/app
  models/user.model.ts
  services/auth.service.ts
  services/visit.service.ts
  guards/auth.guard.ts
  guards/role.guard.ts
  guards/login.guard.ts
  pages/login
  pages/home
  pages/summary
  app-routing.module.ts
  app.module.ts
  app.component.ts
```

Built with Angular 22 (NgModule based).
