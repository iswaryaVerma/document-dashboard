# 📄 Document Dashboard

A full-stack MERN document management dashboard with real-time upload notifications via Socket.IO.

## ✨ Features

- ✅ Single & Multiple file upload
- ✅ Individual progress bars per file
- ✅ Drag & drop upload zone
- ✅ File status tracking
- ✅ Document list with search
- ✅ Download & delete documents
- ✅ Smart notifications (batch message for >3 files)
- ✅ Real-time Socket.IO notifications
- ✅ Notification center with unread badge
- ✅ Mark single / all notifications as read
- ✅ MongoDB persistence
- ✅ Stats dashboard (total files, size, today's uploads)

## 🛠 Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + Socket.IO Client + Axios
- **Backend**: Node.js + Express + Socket.IO + Multer
- **Database**: MongoDB + Mongoose
- **Font**: Livvic | **Theme**: White + Blue (#2563eb)

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB running locally (or MongoDB Atlas URI)

### 1. Clone & Setup

```bash
git clone <your-repo>
cd document-dashboard
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (already included):
```env
MONGO_URI=mongodb://localhost:27017/document-dashboard
PORT=5000
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173**

---

## 📁 Project Structure

```
document-dashboard/
├── backend/
│   ├── server.js           # Express + Socket.IO server
│   ├── models/
│   │   ├── Document.js     # Document schema
│   │   └── Notification.js # Notification schema
│   ├── routes/
│   │   ├── documentRoutes.js
│   │   └── notificationRoutes.js
│   ├── controllers/
│   │   ├── documentController.js
│   │   ├── notificationController.js
│   │   └── multerConfig.js
│   ├── uploads/            # Uploaded files stored here
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── components/
    │   │   ├── Header.jsx        # Navbar + notification bell
    │   │   ├── FileUpload.jsx    # Upload zone + progress bars
    │   │   ├── DocumentTable.jsx # File list + download/delete
    │   │   ├── StatsCards.jsx    # Dashboard stats
    │   │   └── Toast.jsx         # Toast notifications
    │   ├── hooks/
    │   │   └── useSocket.js      # Socket.IO hook
    │   └── utils/
    │       ├── api.js            # Axios instance
    │       └── helpers.js        # Formatters
    └── vite.config.js
```

---

## 🔌 API Endpoints

### Documents
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/documents/upload` | Upload files |
| GET | `/api/documents` | Get all documents |
| GET | `/api/documents/download/:id` | Download a document |
| DELETE | `/api/documents/:id` | Delete a document |

### Notifications
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/notifications` | Get all notifications |
| GET | `/api/notifications/unread-count` | Get unread count |
| PUT | `/api/notifications/:id/read` | Mark one as read |
| PUT | `/api/notifications/read-all` | Mark all as read |
| DELETE | `/api/notifications/:id` | Delete notification |

---

## ⚡ Socket.IO Events

| Event | Direction | Payload |
|-------|-----------|---------|
| `uploadComplete` | Server → Client | `{ message, count, notification }` |

---

## 📝 Environment Variables

```env
MONGO_URI=mongodb://localhost:27017/document-dashboard
PORT=5000
```
