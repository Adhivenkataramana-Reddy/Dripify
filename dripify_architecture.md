# Dripify: Architectural Structure & Flowcharts

This document provides visual representations of Dripify's architecture, user flows, and database structures to help you explain the project easily in an interview setting.

## 1. High-Level System Architecture

This diagram illustrates how the different technologies interact with each other, from the user's browser down to the database.

```mermaid
graph TD
    %% Define Styles
    classDef frontend fill:#3b82f6,stroke:#1d4ed8,stroke-width:2px,color:#fff;
    classDef backend fill:#10b981,stroke:#047857,stroke-width:2px,color:#fff;
    classDef database fill:#f59e0b,stroke:#b45309,stroke-width:2px,color:#fff;

    %% Client Side
    subgraph Client ["Client Side (Browser)"]
        UI["React 18 UI"]:::frontend
        Router["React Router (SPA Navigation)"]:::frontend
        State["Local State & localStorage (JWT)"]:::frontend
        Axios["Axios HTTP Client"]:::frontend
        
        UI --> Router
        UI --> State
        UI --> Axios
    end

    %% Network
    Axios -- "HTTP Requests (REST)\nJSON Payloads + JWT" --> Gateway

    %% Server Side
    subgraph Server ["Server Side (Node.js + Express)"]
        Gateway["Express API Router"]:::backend
        AuthMiddleware["Auth Middleware (JWT Verification)"]:::backend
        
        Gateway --> AuthMiddleware
        
        subgraph Controllers ["Business Logic Controllers"]
            AuthController["Auth Controller"]:::backend
            ProductController["Product Controller"]:::backend
            CartController["Cart Controller"]:::backend
            WishController["Wishlist Controller"]:::backend
        end
        
        AuthMiddleware --> AuthController
        AuthMiddleware --> ProductController
        AuthMiddleware --> CartController
        AuthMiddleware --> WishController
        
        subgraph Models ["Mongoose ORM"]
            UserModel["User Model"]:::backend
            ProductModel["Product Model"]:::backend
        end
        
        AuthController --> UserModel
        ProductController --> ProductModel
        CartController --> UserModel
        WishController --> UserModel
    end

    %% Database
    subgraph DataLayer ["Database Layer"]
        MongoDB[("MongoDB (NoSQL)")]:::database
    end

    UserModel -- "CRUD Operations" --> MongoDB
    ProductModel -- "CRUD Operations" --> MongoDB
```

## 2. User Journey Flowchart

This flowchart demonstrates the primary paths a user can take through the application, handling both authenticated and unauthenticated states.

```mermaid
flowchart TD
    %% Define nodes
    Start([User visits Dripify])
    Home["Home / Shop Page (Browse Products)"]
    Login["Login / Register Page"]
    Cart["Cart Page"]
    Wishlist["Wishlist Page"]
    Admin["Admin Dashboard"]
    
    %% Logic gates
    IsAuth{"Is User Logged In?"}
    IsAdmin{"Is Role = Admin?"}
    Action{"What action?"}

    %% Flow
    Start --> Home
    Home --> Action
    
    Action -- "Click Login" --> Login
    Action -- "Add to Cart / Wishlist" --> IsAuth
    Action -- "Click Admin Panel" --> IsAuth
    
    Login -- "Success (JWT stored)" --> Home
    
    IsAuth -- "No" --> Login
    IsAuth -- "Yes" --> CheckAction{"Action Type?"}
    
    CheckAction -- "Cart actions" --> Cart
    CheckAction -- "Wishlist actions" --> Wishlist
    CheckAction -- "Admin Panel" --> IsAdmin
    
    IsAdmin -- "No" --> Home
    IsAdmin -- "Yes" --> Admin
    
    %% Post actions
    Admin -. "Manage Inventory" .-> Admin
    Cart -. "Update Quantities" .-> Cart
    Wishlist -. "Move to Cart" .-> Cart
```

## 3. Database Schema Entity Relationship

This ER diagram shows how the Mongoose schemas are structured. Notice how the Cart and Wishlist are embedded inside the User document rather than being separate collections. This is a common NoSQL optimization pattern for read-heavy e-commerce apps.

```mermaid
erDiagram
    USER ||--o{ CART_ITEM : "contains in cart array"
    USER ||--o{ WISHLIST_ITEM : "contains in wishlist array"
    
    CART_ITEM }o--|| PRODUCT : "references"
    WISHLIST_ITEM }o--|| PRODUCT : "references"

    USER {
        ObjectId _id PK
        String name
        String email "Unique"
        String password "Hashed (bcrypt)"
        String role "enum: [user, admin]"
        Date createdAt
        Date updatedAt
    }

    PRODUCT {
        ObjectId _id PK
        String name
        String description
        Number price
        String category "enum: [Men, Women, Kids, Accessories]"
        String imageUrl
        Date createdAt
        Date updatedAt
    }

    CART_ITEM {
        ObjectId product "Ref: Product"
        Number quantity "Default: 1"
    }

    WISHLIST_ITEM {
        ObjectId product "Ref: Product"
    }
```

## How to use this in an Interview:

1. **System Architecture (Diagram 1):** Use this to explain how you separated concerns. Mention that the client is completely decoupled from the server, communicating strictly through a REST API using JSON. Emphasize the role of the `AuthMiddleware` acting as a gatekeeper for protected routes.
2. **User Flow (Diagram 2):** Use this to walk the interviewer through the user experience. Explain how you handle protected routes on the frontend (redirecting unauthenticated users to the Login page) and how role-based routing restricts access to the Admin panel.
3. **Database ER (Diagram 3):** Use this to showcase your understanding of NoSQL database design. Be ready to explain *why* Cart and Wishlist are arrays inside the User document (fast reads, less complex joins) versus a traditional SQL relational database design.
