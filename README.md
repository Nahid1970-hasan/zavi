# Zavi Web

React + JavaScript app with Redux, Context API, RTK Query, Axios, and Tailwind CSS.

## Stack

| Area | Choice |
|------|--------|
| **Framework** | React (Vite) |
| **Language** | JavaScript |
| **State** | Redux Toolkit + Context API |
| **Data fetching** | RTK Query + Axios |
| **Styling** | Tailwind CSS |

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Build:
   ```bash
   npm run build
   ```

## Project structure

- `src/store/` – Redux store, slices, and RTK Query API
- `src/context/` – React Context (e.g. `AppContext`)
- `src/api/` – Axios client and base URL
- `src/hooks/` – Custom hooks (e.g. `useAxiosFetch`)

## Optional env

Create `.env` and set:

- `VITE_API_BASE_URL` – base URL for the Axios client (default: JSONPlaceholder)

## Node version

This project is configured for **Node 16.20.2** (see `.nvmrc`). Use this version when installing and running.

If you get install errors (e.g. EPERM or conflicting deps), remove `node_modules` and `package-lock.json`, then run `npm install` again.
