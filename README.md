# carrental

## 🚗 Car Rental System Backend

A backend service for a **Car Rental System** built using **Node.js, Express, PostgreSQL, and JWT authentication**.

This project demonstrates:
- Secure authentication & authorization
- Ownership-based access control
- Clean REST API design
- Proper database modeling
- Production-ready backend practices

---

## 📌 Features

- User registration & login (JWT-based auth)
- Create, view, update, complete, and cancel bookings
- Strict ownership checks (users can only manage their own bookings)
- Booking status management (`BOOKED`, `COMPLETED`, `CANCELLED`)
- PostgreSQL database with Prisma ORM
- Secure password hashing using bcrypt

---

## 🛠 Tech Stack

- **Node.js**
- **Express**
- **PostgreSQL**
- **Prisma ORM**
- **JWT (JSON Web Token)**
- **bcrypt**
- **TypeScript** (if applicable)

---

## To install dependencies:

```bash
bun install
```

### Prisma setup 
```
bunx prisma migrate dev --name init
bunx prisma generate 
```


### To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.6. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
