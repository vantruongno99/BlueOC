# Task 3 – React + Redux Toolkit (RTK Query) – TypeScript

This project is a small posts app built with **React 18 + TypeScript**, using **Redux Toolkit (RTK)** and **RTK Query** for state management and data fetching.

---

##  Features

- **Get Posts** – Fetches posts from `/posts` and displays them (limited to 10 for readability).  
- **Add Post** – Submits a new post to `/posts`.  
- **Redux Toolkit** – Centralized store via `configureStore`.  
- **RTK Query** – Handles API calls, caching, invalidation automatically.  
- **CSS Modules** – Scoped styling for `PostList` and `PostForm`.  

---

##  Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

---

##  Project Structure

```
src/
  
  store.ts                  # Redux store configuration
  services/
    postsService.ts           # RTK Query API slice (GET + POST)
  ultility
     types/
         post.ts                   # Post interface
  Components/
    PostList.tsx            # Component to display posts
    PostList.module.css     # Scoped styles for list
    PostForm.tsx            # Component to add posts
    PostForm.module.css     # Scoped styles for form
  App.tsx                     # Root component
  main.tsx                    # Entry with <Provider store>
```

---

##  Components

- **PostList.tsx** – Displays the latest 10 posts with a refresh button.  
- **PostForm.tsx** – Controlled form with title/body fields, uses `useAddPostMutation`.  

---

##  Scripts
### Start Vite dev server
```bash
npm run dev
```
###  Build for production
```bash
 npm run build 

```
###  Preview production build
```bash
npm run preview
```


