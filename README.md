
# GitHub User Profile App  
### Async State Management with Redux Thunk & RTK Query

## Overview
This project demonstrates how to manage asynchronous state in React using **Redux Toolkit**.
Two approaches are implemented side-by-side:

- **Redux Thunk** for manual async control
- **RTK Query** for automated data fetching and caching

The app fetches GitHub user profile data using the GitHub REST API.

---

## Tech Stack
- React
- Redux Toolkit
- Redux Thunk
- RTK Query
- Tailwind CSS
- Vite

---

## Folder Structure

```
src/
├── app/
│   └── store.js
├── features/
│   └── github/
│       ├── githubSlice.js   // Redux Thunk
│       └── githubApi.js     // RTK Query
├── components/
│   └── GithubProfile.jsx
├── App.jsx
└── main.jsx
```

---

## Redux Thunk
Redux Thunk is used when custom async logic is required.

### Key Concepts
- `createAsyncThunk`
- Manual loading & error handling
- Full control over API flow

---

## RTK Query
RTK Query is used for server-state management.

### Key Concepts
- `createApi`
- Built-in caching
- Automatic loading & error states
- Auto refetching

---

## GitHub API Token
Due to GitHub rate limits, authenticated requests are used.

Create a `.env` file:

```
VITE_GITHUB_TOKEN=your_token_here
```

---

## Learning Outcome
- Understood async state handling
- Compared Redux Thunk vs RTK Query
- Implemented real-world API protection
- Built a production-level async UI

---

## Author
Asim
