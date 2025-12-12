# Next.js Microfrontend POC (Multi-Zones)

This project demonstrates a **Microfrontend Architecture** using Next.js App Router and **Multi-Zones**. It allows multiple independent Next.js applications to look and feel like a single unified website.

<br>

## 🏗️ Architecture Diagram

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
