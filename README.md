# Visit Tracker

Angular assessment - login, home and summary pages with role based access. Page visits of member users are tracked and shown to admin in summary page. Everything is saved in localStorage.

## Run

```
npm install
npm start
```

then open http://localhost:4200

## What's done

- Login page with validation
- Auth service and guards for secured pages
- Home page for all logged in users
- Summary page only for admin (member gets redirected to home)
- Visit service tracks member page visits
- Summary shows visit count and visit times for each member
- Admin can clear visits
- Logout

Angular 22
