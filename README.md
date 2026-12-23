# Numerical Methods Calculator

A web calculator for numerical methods, built with Next.js and TypeScript. Enter an equation or a matrix in the browser and get the result.

## Methods

| Topic | Methods |
| --- | --- |
| Root of equations | Bisection, False Position, One-Point Iteration, Newton-Raphson, Secant |
| Linear algebra | Cramer's Rule, Gauss Elimination, Gauss-Jordan, Matrix Inversion, LU Decomposition, Cholesky Decomposition, Jacobi, Gauss-Seidel, Conjugate Gradient |
| Interpolation | Newton's Divided Difference, Lagrange |
| Integration | Trapezoidal |
| Differentiation | First Divided Difference |

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, MUI, math.js, Prisma and MySQL.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
```

Copy `.env.example` to `.env`, then:

```bash
npx prisma generate
npm run dev
```

Open <http://localhost:3000>.

### Database (optional)

MySQL is only needed for the random problem feature on the Trapezoidal page. To use it:

1. Set `DATABASE_URL` in `.env` to your own MySQL credentials. Do not commit this file.
2. Create the table with `npx prisma db push`. Use a new or empty database, because this command changes the schema to match `prisma/schema.prisma`.
3. Add some rows to the `integration` table (`equation`, `from`, `to`).

## Project structure

```
src/app/ROE              Root-finding pages
src/app/linear-algebra   Linear system pages
src/app/interpolation    Interpolation pages
src/app/intergration     Integration pages
src/app/differentiation  Differentiation page
src/app/api              API routes
src/components           Shared page layouts and inputs
src/lib                  Shared numeric helpers
prisma/                  Database schema
backend/                 Standalone Express server, not used by the web app
```
