# Next.js Microfrontend POC (Multi-Zones)

This project demonstrates a **Microfrontend Architecture** using Next.js App Router and **Multi-Zones**. It allows multiple independent Next.js applications to look and feel like a single unified website.

<br>

## 🗝️ Key Concepts

### 1. What are Multi-Zones?
**Multi-Zones** is a feature in Next.js that allows you to merge multiple independent Next.js applications into a single URL.
-   Normally, one website = one Next.js app.
-   With Multi-Zones, `example.com/blog` can be App A and `example.com/shop` can be App B.
-   To the user, it feels like one seamless site.

### 2. What are Rewrites?
**Rewrites** are the "glue" that makes Multi-Zones work. They act like a traffic director on the server.
-   When a user visits `/dashboard`, the Host server sees the request.
-   Instead of saying "I don't have that page", it secretly fetches the page from `localhost:3001/dashboard` (the Remote app).
-   The user sees the URL `/dashboard` and the content, never knowing it came from a different application.

<br>

## � Comparison: Multi-Zones vs Module Federation

You might know about `@module-federation/nextjs-mf`. Here is why we chose Multi-Zones for this POC:

| Feature | Multi-Zones (Implemented) | Module Federation (nextjs-mf) |
| :--- | :--- | :--- |
| **Concept** | **Server-side stitching**. The Host proxies request to Remotes. | **Client-side stitching**. The Host fetches JS bundles from Remotes. |
| **Navigation** | Native `<a>` tags (Hard Navigation). Loads a new HTML document. | `Link` component (Soft Navigation). Loads only JSON/JS updates. |
| **App Router Support** | ✅ **Full Support**. It's a native Next.js feature. | ⚠️ **Experimental/Partial**. Has issues with Server Components (RSC). |
| **Complexity** | 🟢 **Low**. Just config rewrites. | 🔴 **High**. Requires Webpack config & shared dependencies management. |
| **Visuals** | Layouts must be duplicated in each app to prevent "flashing". | Layouts can be truly shared as components. |
| **Best For** | Independent verticals (e.g., Blog vs Shop) where seamless Client-side nav isn't critical. | Highly integrated apps needing shared state and seamless SPA feel. |

**Why we switched**: We initially tried Module Federation, but it is currently unstable with the **Next.js App Router**. Multi-Zones provides a stable, "good enough" experience for splitting up a large application.

<br>

## �🏗️ Architecture Diagram

Here is how the applications are wired together. The **Host** acts as the main gateway, and it "stitches" the other applications together using **Rewrites**.

```mermaid
graph TD
    User((User 👤))
    
    subgraph "Host Application (Port 3000)"
        Host[Host Shell / Host Router]
        Sidebar[Shared Sidebar]
        Env[next.config.mjs]
    end

    subgraph "Remote Applications"
        Dash[Dashboard App 🟢]
        An[Analytics App 🟣]
        Set[Settings App 🟠]
    end

    User -->|Visits localhost:3000| Host
    
    Host -->|Route: /| Host
    Host -- "Rewrite: /dashboard/*" --> Dash
    Host -- "Rewrite: /analytics/*" --> An
    Host -- "Rewrite: /settings/*" --> Set

    style Host fill:#2d3748,stroke:#fff,color:#fff
    style Dash fill:#d1fae5,stroke:#047857
    style An fill:#f3e8ff,stroke:#7e22ce
    style Set fill:#ffedd5,stroke:#c2410c
```

<br>

## 🍼 Explained for a Baby (ELI5)

Imagine you are building a **Big Shopping Mall** (The Website).

1.  **The Host (The Mall Main Entrance)**:
    -   When you walk into the mall, you see the main hallway, the directory map, and the security guards. This is our **Host App**.
    -   It doesn't sell anything itself, but it helps you get where you want to go.

2.  **The Remotes (The Specific Stores)**:
    -   Inside the mall, there are different stores: a **Toy Store** (Dashboard), a **Clothes Store** (Analytics), and a **Food Court** (Settings).
    -   Each store has its own manager and employees. They can decorate their store internally however they want.
    -   **Important**: Even though they are different stores, they all have the same glass doors and floor tiles (The **Sidebar & Navbar**) so the mall feels connected.

3.  **The Rewrites (The Hallways)**:
    -   When you walk from the Main Entrance to the Toy Store, you don't leave the building. You just walk down a hallway.
    -   Our code does the same thing. When you click "Dashboard", the Host says "Oh, you want the Toy Store? Here it is!" and shows it to you immediately without making you leave the website.

<br>

## 🧠 How it Works (Technical)

This architecture uses **Next.js Multi-Zones**. Here is the magic explained simply:

1.  **Independent Apps**: We have 4 separate Next.js apps running on different ports (3000, 3001, 3002, 3003). They don't know about each other.
2.  **BasePath**: Each Remote app is configured with a `basePath` (e.g., `/dashboard`). This means every page and asset (JS/CSS) it serves starts with that prefix.
3.  **The Host Rewrite**:
    -   The Host app (Port 3000) has a rule in `next.config.mjs`:
        *"If a user asks for anything starting with `/dashboard`, don't look on my server. Go fetch it from `localhost:3001/dashboard` and show it to the user."*
    -   This is called a **Rewrite**. It happens on the server, so the URL stays clean (`localhost:3000/dashboard`) and the user thinks they are on one site.
4.  **Navigation**:
    -   When you click a link in the Sidebar, we use a standard `<a href="...">` tag.
    -   This forces the browser to ask the server for the new page, triggering the Rewrite rule again.

<br>

## ➕ How to Add a New App

Want to add a "Profile" app? Follow these steps:

1.  **Create the App**:
    -   Run `npx create-next-app@latest apps/profile`.
    -   Choose the same settings (Tailwind, TypeScript, App Router).

2.  **Configure BasePath**:
    -   Open `apps/profile/next.config.mjs` and add:
        ```js
        const nextConfig = {
          basePath: '/profile',
        };
        ```

3.  **Configure Port**:
    -   Open `apps/profile/package.json`.
    -   Change the dev script to: `"dev": "next dev -p 3004"`.

4.  **Connect to Host**:
    -   Open `apps/host/next.config.mjs`.
    -   Add a new rewrite rule:
        ```js
        {
          source: '/profile/:path*',
          destination: 'http://localhost:3004/profile/:path*',
        }
        ```

5.  **Update Sidebar**:
    -   Add a link to `/profile` in `apps/host/src/components/Sidebar.tsx` (and in other apps too).

6.  **Run It**:
    -   Update the root `package.json` to include `"npm run dev --workspace=apps/profile"`.
    -   Restart `npm run dev`.

<br>

## 🚀 Future Enhancements

Here are some cool things we can add later to make it even better:

1.  **Shared State (Global Memory)**:
    -   *Idea*: If you log in at the Main Entrance, all the stores should know who you are.
    -   *Tech*: Use cookies, local storage, or a small library to share `UserSession` across all apps.

2.  **Shared Component Library (UI Kit)**:
    -   *Idea*: Instead of copying the Sidebar and Navbar code into every app (which is hard to update), we make a single "UI Package".
    -   *Tech*: Create a `packages/ui` folder and import buttons/headers from there.

3.  **Active Link Highlighting**:
    -   *Idea*: The Sidebar should glow based on which store you are currently in.
    -   *Tech*: Use logic to check the current URL and highlight the correct button.

4.  **Unified Build System**:
    -   *Idea*: Build everything with one command.
    -   *Tech*: We already use a basic version, but tools like **Turborepo** can make it super fast.

<br>

## 🛠️ How to Run It

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the engines**:
    ```bash
    npm run dev
    ```
    *(This starts all 4 applications at the same time!)*

3.  **Visit the Mall**:
    Open [http://localhost:3000](http://localhost:3000)
