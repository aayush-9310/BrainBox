# BrainBox

BrainBox is a personal knowledge management web application that helps you save, organize, share, and revisit useful digital content in one place.

Useful resources often get scattered across different platforms. BrainBox gives you a central vault where you can keep saved posts, links, videos, and URLs, find them later, and share them with other people whenever you want. 

🌐 **Live Application:** (https://second-brain-se4g.vercel.app/)

## Tech Stack

- **Frontend:** React.js, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, TypeScript
- **Database:** MongoDB with Mongoose
- **Authentication:** bcrypt for password hashing
- **Containerization:** Docker, Docker Compose
- **Deployment:** Vercel (Frontend), Render (Backend)

## Features

- **User Authentication:** Secure user registration and login.
- **Save Content:** Store useful posts, links, videos, and URLs in one place.
- **Organize Content:** Organize saved resources using available platform categories.
- **Search & Filter:** Easily find saved content using search and filtering options.
- **Share Individual Content:** Share any saved post, link, video, or URL with anyone you want.
- **Share Entire Vault:** Share your complete vault with others for project collaboration, helping others, or sharing useful resources.
- **Dockerized Application:** Start the entire application using a single Docker Compose command without lengthy manual setup.

## Run with Docker Compose

BrainBox uses Docker Compose to simplify application setup. Instead of installing dependencies and starting frontend and backend services separately, you can start the application using a single command.

### Prerequisites

- Docker Desktop installed and running.
- Git installed.

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/aayush-9310/BrainBox.git
```

**2. Navigate to the project directory**

```bash
cd BrainBox
```

**3. Start the application**

```bash
docker compose up --build
```

Docker Compose automatically builds the required images and starts the services defined in the `docker-compose.yml` file.

**4. Start in detached mode (Background)**

```bash
docker compose up -d --build
```

The `-d` flag runs containers in the background, allowing you to continue using your terminal.

**5. Stop the application**

```bash
docker compose down
```

This stops and removes the containers and network while preserving named volumes and their data.

**6. Stop containers without removing them**

```bash
docker compose stop
```

**7. Restart previously stopped containers**

```bash
docker compose start
```

> Make sure to configure the required environment variables before starting the application.

## 🚀 Deployment

BrainBox is deployed using:

- **Frontend:** [Vercel](https://vercel.com/)
- **Backend:** [Render](https://render.com/)

 **Live Demo:** https://second-brain-se4g.vercel.app/
