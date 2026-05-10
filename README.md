# TaskFlow UI

A minimalist, high-performance task management interface built with React, TypeScript, and Vite. TaskFlow focuses on speed, clarity, and a modern aesthetic.

![TaskFlow Screenshot](https://via.placeholder.com/800x400?text=TaskFlow+UI+Minimalist+Design)

## 🚀 Features

- **Modern UI**: High-whitespace, minimalist design with a focus on typography.
- **Task Management**: Create, toggle completion, and delete tasks.
- **Optimistic Updates**: Instant UI response with automatic error rollbacks.
- **Responsive**: Fully optimized for mobile and desktop screens.
- **Dark Mode**: Native support for system-level dark mode settings.
- **Fast**: Built on Vite for lightning-fast HMR and small bundle sizes.
- **CORS-Free**: Built-in proxy strategy for seamless API integration.

## 🛠️ Tech Stack

- **Frontend**: React 19 (TypeScript)
- **Build Tool**: Vite
- **Icons**: Lucide React
- **API Client**: Axios
- **Styling**: Vanilla CSS (CSS Variables)

## 🏁 Getting Started

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   - The UI will be available at `http://localhost:5173`.
   - Ensure your backend is running on `http://localhost:3000`. Vite will automatically proxy `/api` requests to it.

### 🐳 Docker Deployment

To run TaskFlow UI in a container:

1. **Build the Docker image**:
   ```bash
   docker build -t task-ui .
   ```

2. **Run the container (Local)**:
   - **Linux/Ubuntu**:
     ```bash
     docker run -p 8080:80 --add-host=host.docker.internal:host-gateway task-ui
     ```
   - **macOS/Windows**:
     ```bash
     docker run -p 8080:80 task-ui
     ```

The application will be available at `http://localhost:8080`.

## ⚙️ Configuration (Docker/Kubernetes)

The application supports **runtime configuration** of the API proxy. This allows you to use the same Docker image across different environments by providing environment variables.

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | The path/URL the browser uses | `/api` |
| `BACKEND_URL` | Internal URL Nginx uses to proxy requests | `http://host.docker.internal:3000` |

### Health Check

The application provides a `/health` endpoint to validate its status. It performs the following checks:
- **Nginx Status**: Ensures the web server is responsive.
- **Asset Integrity**: Verifies that `index.html` exists.
- **Runtime Config**: Verifies that `env-config.js` was successfully generated during startup.

### Kubernetes Deployment (k9s)

When deploying to a cluster, set `BACKEND_URL` to the internal service name of your API:

```yaml
# Deployment snippet
containers:
- name: task-ui
  image: task-ui:latest
  resources:
    requests:
      cpu: "100m"
      memory: "128Mi"
    limits:
      cpu: "200m"
      memory: "256Mi"
  livenessProbe:
    httpGet:
      path: /health
      port: 80
    initialDelaySeconds: 5
    periodSeconds: 10
  readinessProbe:
    httpGet:
      path: /health
      port: 80
    initialDelaySeconds: 2
    periodSeconds: 5
  env:
  - name: BACKEND_URL
    value: "http://task-api:3000"
  - name: VITE_API_BASE_URL
    value: "/api"
```

This setup ensures that the browser talks to the UI on the same origin (e.g., `taskflow.com/api`), and Nginx forwards those requests to your backend service internally, **bypassing CORS entirely**.

## 📁 Project Structure

```text
src/
├── assets/        # Static assets (images, logos)
├── components/    # Reusable React components
│   ├── Header.tsx
│   ├── TaskForm.tsx
│   ├── TaskItem.tsx
│   └── TaskList.tsx
├── services/      # API integration and types
│   └── api.ts
├── styles/        # Global CSS and design variables
│   └── variables.css
├── App.tsx        # Main application layout
└── main.tsx       # Entry point
```

## 📄 License

MIT
