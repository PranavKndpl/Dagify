# VectorShift Technical Assessment 🚀

**🚀 Live Demo: [https://dagify-phi.vercel.app/](https://dagify-phi.vercel.app/)**

A full-stack node-based workflow editor built with **React**, **React Flow**, **Zustand**, and **Tailwind CSS** on the frontend, powered by a **Python / FastAPI** backend.

This project goes beyond the baseline requirements to deliver an enterprise-grade UI/UX, robust global state management, and bulletproof graph theory logic.

## 🏗️ Architecture & Features

### Part 1: Node Abstraction & Scalability

To eliminate boilerplate and make the creation of new nodes effortless, I engineered a highly flexible `BaseNode` component.

* **Configuration-Driven UI:** Nodes can pass a simple `fields` array to automatically render standardized inputs and dropdowns, or pass custom HTML via the `children` prop for specialized interfaces.
* **Dynamic Theme Mapping:** Implemented a safe color dictionary that dynamically styles node borders, icon backgrounds, and text colors without causing Tailwind purging issues.
* **Global State Synchronization:** Hooked every input up to the Zustand store (`updateNodeField`) ensuring the backend always receives the most up-to-date user data on submit.
* **5 New Custom Nodes:** Rapidly deployed `Prompt`, `Condition`, `API Request`, `Merge`, and `Note` nodes to prove the abstraction's flexibility.
* **Immutable Global State:** Refactored the Zustand store to strictly follow immutable update patterns, ensuring seamless React re-renders and preventing side-effect bugs across the node graph.

### Part 2: UI / UX Overhaul

The default React Flow sandbox was completely transformed into a premium, production-ready interface using **Tailwind CSS v3**.

* **Glassmorphism & Layout:** Upgraded the toolbar with a frosted glass effect and expanded the canvas to take up the full screen (`w-screen h-full`).
* **Advanced Edge Styling:** Replaced the default dashed `smoothstep` lines with clean, solid Bezier curves and arrowheads.
* **Smart Handles:** Handles now dynamically fill with a solid color when an edge is connected to them, providing instant visual feedback.
* **Custom Animated Modal:** Replaced the native, blocking browser `alert()` with a custom, beautifully animated Tailwind modal that blurs the background and color-codes the DAG result.
* **Double-Click Edge Deletion:** Enhanced React Flow's default wire management by implementing a custom double-click handler on edges, allowing users to easily delete connections without hunting for keyboard shortcuts.

### Part 3: Advanced Text Node Logic

The Text Node was upgraded into a "smart" component with advanced local logic.

* **Auto-Resizing:** Utilized `useRef` and `useEffect` to measure `scrollHeight` and `scrollWidth`, dynamically expanding the node as the user types.
* **Dynamic Variable Parsing:** Implemented a `useMemo` Regex parser that scans for `{{ variables }}` and automatically renders evenly-spaced target handles on the left side of the node.
* **"Ghost Wire" Edge Cleanup:** Wrote a custom `useEffect` that listens for deleted variables and explicitly tells React Flow to destroy any orphaned edges that were connected to the now-missing handle, preventing backend payload crashes.

### Part 4: Backend Integration & Graph Theory

The FastAPI backend was upgraded to handle complex JSON payloads and graph calculations.

* **RESTful Standards:** Refactored the endpoint to `POST /pipelines/parse` using Pydantic models for strict type validation.
* **CORS Middleware:** Enabled cross-origin resource sharing to allow seamless communication between the React dev server and FastAPI.
* **DAG Detection (DFS):** Implemented a Depth-First Search cycle-detection algorithm. It tracks visited states (0 = unvisited, 1 = visiting, 2 = safe) to mathematically prove whether the user's pipeline forms a Directed Acyclic Graph.

---

## 💻 How to Run the Application

### 1. Start the Frontend

Navigate to the frontend directory, install dependencies (including Tailwind), and start the server:

```bash
cd frontend
npm install
npm install -D tailwindcss@3 postcss autoprefixer
npm start
```

*The React application will run on `http://localhost:3000`.*

### 2. Start the Backend

Open a new terminal window, navigate to the backend directory, and start the FastAPI server:

```bash
cd backend
pip install fastapi uvicorn pydantic
uvicorn main:app --reload

```

*The Python backend will run on `http://localhost:8000`.*

---

*Built for the VectorShift Technical Assessment.*

