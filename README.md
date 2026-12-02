<div align="center">

# Spring Mircoservice
### Spring Boot Microservices · Angular · Docker · Kubernetes · AWS EKS

A distributed food delivery application built with a **Spring Boot microservices architecture**, containerized with **Docker**, orchestrated with **Kubernetes**, and deployed on **Amazon EKS**.

<img src="https://skillicons.dev/icons?i=java,spring,postgres,mongodb,maven,typescript,angular,docker,kubernetes,aws,git,github" />

</div>

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [Learning Goals](#-learning-goals)
3. [Architecture](#-architecture)
4. [Services at a Glance](#-services-at-a-glance)
5. [Tech Stack](#-tech-stack)
6. [Service Details](#-service-details)
7. [Frontend](#-frontend)
8. [Service Discovery with Eureka](#-service-discovery-with-eureka)
9. [Data Layer and Polyglot Persistence](#-data-layer-and-polyglot-persistence)
10. [Project Structure](#-project-structure)
11. [Screenshots](#-screenshots)

---

## 📖 Project Overview

This project is a **food delivery application** built as a set of independent Spring Boot microservices with an Angular single-page frontend.

It was created primarily as a **hands-on learning project** to gain practical experience in designing, building, containerizing, and deploying a distributed application using modern backend and cloud technologies.

The system consists of:

- **Four independent backend microservices** (User, Restaurant, Food, Order)
- **One Eureka service discovery server**
- **One Angular frontend**
- **Kubernetes manifests** for deployment on **AWS EKS**

Each backend service is a standalone Spring Boot application with its own codebase, its own configuration, and its own database connection.

---

## 🎯 Learning Goals

The project was built to gain practical, real-world exposure to:

- ✅ Microservices architecture and distributed application development
- ✅ Spring Boot and Spring Cloud
- ✅ Service discovery with Netflix Eureka
- ✅ Containerization with Docker
- ✅ Container image management with Docker Hub
- ✅ Container orchestration with Kubernetes
- ✅ Cloud deployment on Amazon Web Services (AWS), specifically Amazon Elastic Kubernetes Service (EKS)
- ✅ Polyglot persistence (PostgreSQL + MongoDB)
- ✅ Managing configuration and secrets in Kubernetes (ConfigMaps and Secrets)

---

## 🏗 Architecture

At a high level, the application follows a container-based microservices layout:

```text
                        ┌──────────────────────────┐
                        │     Angular Frontend     │
                        │  (food-delivery-frontend)│
                        └────────────┬─────────────┘
                                     │
          ┌──────────────┬───────────┴───┬──────────────┐
          ▼              ▼               ▼              ▼
   ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
   │ User Service│ │ Restaurant  │ │ Food Service│ │Order Service│
   │             │ │  Service    │ │             │ │             │
   └──────┬──────┘ └──────┬──────┘ └──────┬──────┘ └──────┬──────┘
          │               │               │               │
          ▼               ▼               ▼               ▼
   ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
   │ PostgreSQL  │ │ PostgreSQL  │ │ PostgreSQL  │ │   MongoDB   │
   └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘

        All backend services register with ──►  ┌────────────────┐
                                                │  Eureka Server │
                                                │(Service Registry)│
                                                └────────────────┘
```

> **Note:** The diagram shows the logical layout of the system: which services exist, which databases they use, and that they register with Eureka. For the exact request flow between individual services, please refer to the source code of each service.

### Deployment Flow

```text
 Source Code ──► Dockerfile ──► Docker Image ──► Docker Hub ──► Kubernetes Manifests ──► Amazon EKS
```

1. Each backend microservice and the Angular frontend has its own **Dockerfile**.
2. Docker images are built for each application.
3. Images are published to **Docker Hub**.
4. **Kubernetes manifests** define deployments and application configuration.
5. The applications are deployed and managed on **Amazon EKS**.

---

## 🧩 Services at a Glance

| Service | Responsibility | Database | Technology |
|---|---|---|---|
| **User Service** | User management | PostgreSQL | Spring Boot |
| **Restaurant Service** | Restaurant management | PostgreSQL | Spring Boot |
| **Food Service** | Food catalogue management | PostgreSQL | Spring Boot |
| **Order Service** | Order management | MongoDB | Spring Boot |
| **Eureka Server** | Service discovery | None | Spring Cloud Netflix Eureka |
| **Frontend** | User interface | None | Angular, TypeScript |

---

## 🛠 Tech Stack

| Category | Technologies |
|---|---|
| **Programming Language** | Java |
| **Backend Framework** | Spring Boot |
| **Microservices Framework** | Spring Cloud |
| **Service Discovery** | Netflix Eureka |
| **Frontend** | Angular, TypeScript |
| **Relational Database** | PostgreSQL |
| **NoSQL Database** | MongoDB |
| **Containerization** | Docker |
| **Container Registry** | Docker Hub |
| **Container Orchestration** | Kubernetes |
| **Cloud Platform** | AWS |
| **Managed Kubernetes** | Amazon EKS |
| **Build Tool** | Maven (with Maven Wrapper) |
| **Version Control** | Git, GitHub |

<div align="center">
<img src="https://skillicons.dev/icons?i=java,spring,postgres,mongodb,maven,typescript,angular,docker,kubernetes,aws,git,github" />
</div>

---

## 🔍 Service Details

### 👤 User Service

- **Purpose:** Handles user management for the application.
- **Database:** PostgreSQL
- **Package:** `com.nazir20.user_service`
- **Configuration:** `application.yml`, `application-dev.yml`, `application-local.yml`

### 🏪 Restaurant Service

- **Purpose:** Handles restaurant management.
- **Database:** PostgreSQL
- **Package:** `com.nazir20.restaurant_service`
- **Configuration:** `application.yml`, `application-dev.yml`, `application-local.yml`

### 🍕 Food Service

- **Purpose:** Manages the food catalogue.
- **Database:** PostgreSQL
- **Package:** `com.nazir20.food_service`
- **Configuration:** `application.yaml`, `application-dev.yml`, `application-local.yml`

### 🧾 Order Service

- **Purpose:** Handles order management.
- **Database:** MongoDB
- **Package:** `com.nazir20.order_service`
- **Configuration:** `application.yaml`, `application-dev.yml`, `application-local.yml`

### 🧭 Eureka Server

- **Purpose:** Acts as the service registry so registered microservices can discover each other.
- **Database:** None
- **Package:** `com.nazir20.eureka`
- **Configuration:** `application.yml`

> 📌 For the exact REST endpoints, request/response models, and entity definitions of each service, please see the corresponding `src/main/java` directory. They are intentionally not duplicated here to keep this README accurate to the source code.

---

## 🎨 Frontend

The frontend is a **single-page application** built with **Angular** and **TypeScript**.

### Main Features / Screens

| Module | Description |
|---|---|
| **Header** | Application header and navigation |
| **Restaurant Listing** | Displays the list of available restaurants |
| **Food Catalogue** | Displays the food items offered |
| **Order Summary** | Displays the summary of an order |

### Frontend Structure

```text
food-delivery-frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── constants/
│   │   ├── food-catalogue/
│   │   ├── header/
│   │   ├── order-summary/
│   │   ├── restaurant-listing/
│   │   ├── shared/
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── app.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── Dockerfile
├── angular.json
├── package.json
└── tsconfig.json
```

---

## 🧭 Service Discovery with Eureka

**Netflix Eureka** is used as the service discovery server. Instead of hard-coding the network location of every service, microservices register themselves with Eureka, and other services can look them up by name.

Benefits of this approach:

- Services can be located by logical name rather than fixed addresses.
- Instances can come and go without manual reconfiguration of consumers.
- It provides a central view of which services are currently registered.

The Eureka server lives in the `eureka/` directory and has its own Dockerfile and Kubernetes manifest (`deployment/aws/eureka-manifest.yml`).

---

## 🗄 Data Layer and Polyglot Persistence

This project uses **polyglot persistence**, meaning that different services use different database technologies depending on their needs.

| Service | Database | Type |
|---|---|---|
| User Service | PostgreSQL | Relational |
| Restaurant Service | PostgreSQL | Relational |
| Food Service | PostgreSQL | Relational |
| Order Service | MongoDB | NoSQL (Document) |

Each service owns its own data and database configuration, following the microservices principle of decentralized data management.

---

## 📂 Project Structure

```text
spring-microservice/
│
├── deployment/
│   └── aws/
│       ├── configmap-example.yml
│       ├── eureka-manifest.yml
│       ├── food-manifest.yml
│       ├── order-manifest.yml
│       ├── restaurant-manifest.yml
│       ├── secret-example.yml
│       └── user-manifest.yml
│
├── eureka/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/nazir20/eureka/
│   │   │   └── resources/
│   │   │       └── application.yml
│   │   └── test/
│   ├── Dockerfile
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── food-delivery-frontend/
│   ├── public/
│   ├── src/
│   ├── Dockerfile
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
│
├── food-service/
│   ├── src/main/java/com/nazir20/food_service/
│   ├── src/main/resources/
│   │   ├── application-dev.yml
│   │   ├── application-local.yml
│   │   └── application.yaml
│   ├── Dockerfile
│   └── pom.xml
│
├── order-service/
│   ├── src/main/java/com/nazir20/order_service/
│   ├── src/main/resources/
│   │   ├── application-dev.yml
│   │   ├── application-local.yml
│   │   └── application.yaml
│   ├── Dockerfile
│   └── pom.xml
│
├── restaurant-service/
│   ├── src/main/java/com/nazir20/restaurant_service/
│   ├── src/main/resources/
│   │   ├── application-dev.yml
│   │   ├── application-local.yml
│   │   └── application.yml
│   ├── Dockerfile
│   └── pom.xml
│
├── screenshots/
│   ├── page-1.png
│   └── page-2.png
│
└── user-service/
    ├── src/main/java/com/nazir20/user_service/
    ├── src/main/resources/
    │   ├── application-dev.yml
    │   ├── application-local.yml
    │   └── application.yml
    ├── Dockerfile
    └── pom.xml
```

> Generated Maven `target/` directories and build artifacts are intentionally excluded from this overview. Each backend service also includes `mvnw`, `mvnw.cmd`, and a `src/test/` directory.

### Directory Guide

| Directory | Purpose |
|---|---|
| `deployment/aws/` | Kubernetes manifests, plus example ConfigMap and Secret files |
| `eureka/` | Eureka service discovery server |
| `food-delivery-frontend/` | Angular frontend application |
| `food-service/` | Food catalogue microservice |
| `order-service/` | Order management microservice |
| `restaurant-service/` | Restaurant management microservice |
| `user-service/` | User management microservice |
| `screenshots/` | Application screenshots |

---

## 🖼 Screenshots

![Page 1](screenshots/page-1.png)
![Page 2](screenshots/page-2.png)

---

<div align="center">

<img src="https://skillicons.dev/icons?i=java,spring,postgres,mongodb,docker,kubernetes,aws" />

*Built to learn microservices, containers, and cloud deployment.*

</div>
